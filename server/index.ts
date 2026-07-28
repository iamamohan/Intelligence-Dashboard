import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { GoogleGenAI } from '@google/genai';
import multer from 'multer';
const rawPdfParse = require('pdf-parse');

async function parsePdfBuffer(buffer: Buffer): Promise<string> {
  if (rawPdfParse.PDFParse) {
    const parser = new rawPdfParse.PDFParse({ data: buffer });
    const textResult = await parser.getText();
    if (typeof parser.destroy === 'function') await parser.destroy();
    return textResult.text;
  }
  const fn = typeof rawPdfParse === 'function' ? rawPdfParse : (rawPdfParse.default || rawPdfParse);
  if (typeof fn === 'function') {
    const data = await fn(buffer);
    return data.text;
  }
  throw new Error("Unable to initialize PDF parser");
}

import mammoth from 'mammoth';
import Conversation from './models/Conversation';
import Report from './models/Report';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { buildAnalysisMessages, verifyReport } from './services/analysisPrompt';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'dummy_key',
});

const upload = multer({ storage: multer.memoryStorage() });

// Routes
app.use('/.well-known', (req, res) => {
  res.setHeader('Content-Security-Policy', "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:");
  res.status(200).json({});
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/conversations', async (req: Request, res: Response) => {
  try {
    const { client_name, transcript, date } = req.body;
    const conversation = new Conversation({ client_name, transcript, date });
    await conversation.save();
    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save conversation' });
  }
});

app.post('/api/conversations/upload', upload.single('file'), async (req: Request, res: Response): Promise<any> => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    let transcript = '';
    const { client_name, date } = req.body;

    if (req.file.mimetype === 'application/pdf') {
      transcript = await parsePdfBuffer(req.file.buffer);
    } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ buffer: req.file.buffer });
      transcript = result.value;
    } else if (req.file.mimetype === 'text/plain' || req.file.originalname.endsWith('.txt')) {
      transcript = req.file.buffer.toString('utf-8');
    } else {
      return res.status(400).json({ error: 'Unsupported file type. Please upload PDF, TXT, or DOCX' });
    }

    const conversation = new Conversation({ client_name: client_name || 'Unknown', transcript, date });
    await conversation.save();
    res.status(201).json(conversation);
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: 'Failed to process file' });
  }
});

app.post('/api/conversations/:id/analyze', async (req: Request, res: Response): Promise<any> => {
  try {
    const conversation = await Conversation.findById(req.params.id);
    if (!conversation) return res.status(404).json({ error: 'Conversation not found' });
    if (!conversation.transcript || conversation.transcript.trim() === '') {
      return res.status(400).json({ error: 'Conversation transcript is empty. Cannot analyze.' });
    }

    // Build Messages
    const analysisReq = buildAnalysisMessages(conversation.transcript || '', conversation.client_name);

    let jsonStr = "";
    let reportData = null;
    let retries = 0;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
      return res.status(400).json({ error: 'GEMINI_API_KEY is not configured in server/.env file' });
    }

    const ai = new GoogleGenAI({ apiKey });

    const candidateModels = Array.from(new Set([
      process.env.GEMINI_MODEL || "gemini-2.5-flash",
      "gemini-2.0-flash",
      "gemini-2.0-flash-lite"
    ]));

    let lastLlmError: any = null;

    for (const modelName of candidateModels) {
      analysisReq.model = modelName;
      retries = 0;
      reportData = null;

      while (retries < 2 && !reportData) {
        try {
          if (retries === 1) {
            analysisReq.contents += "\n\nREMINDER: You must return ONLY valid JSON matching the exact schema. No markdown fences, no prose. Failing to do so will cause a critical system error.";
          }
          const response = await ai.models.generateContent(analysisReq as any);
          jsonStr = response.text || "";
          lastLlmError = null;
        } catch (llmError: any) {
          console.error(`LLM Error on model ${modelName}:`, llmError?.message || llmError);
          lastLlmError = llmError;
          break; // Move to next candidate model if this model fails
        }

        if (jsonStr.includes('```json')) {
          jsonStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
        } else if (jsonStr.includes('```')) {
          jsonStr = jsonStr.replace(/```/g, '').trim();
        }
        
        try {
          reportData = JSON.parse(jsonStr);
        } catch (parseError) {
          console.error("Parse Error on attempt", retries + 1, ":", parseError, "Raw Response:", jsonStr);
          retries++;
        }
      }

      if (reportData) break; // Success!
    }

    if (!reportData) {
      if (lastLlmError) {
        const errStr = JSON.stringify(lastLlmError) + (lastLlmError?.message || "");
        if (errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED')) {
          return res.status(429).json({ 
            error: "Gemini API rate limit (quota) exceeded for your API key. Please wait ~30-60 seconds and try again, or use a key with higher quota." 
          });
        }
        return res.status(502).json({ error: `LLM API Error: ${lastLlmError?.message || lastLlmError}` });
      }
      return res.status(500).json({ error: "Failed to generate report from LLM response after retries." });
    }

    // Run secondary verification pass
    reportData = verifyReport(reportData, conversation.transcript);

    // Add review_status properties to all fields
    const augmentWithReview = (obj: any) => {
       if (!obj) return undefined;
       return { ...obj, review_status: 'pending' };
    }

    const newReport = new Report({
      conversationId: conversation._id,
      client_name: reportData.client_name || conversation.client_name,
      week_of: reportData.week_of || new Date().toISOString().split('T')[0],
      summary: augmentWithReview(reportData.summary),
      nutrition_adherence: augmentWithReview(reportData.nutrition_adherence),
      exercise_steps: augmentWithReview(reportData.exercise_steps),
      sleep: augmentWithReview(reportData.sleep),
      water_intake: augmentWithReview(reportData.water_intake),
      symptoms_stress: augmentWithReview(reportData.symptoms_stress),
      engagement_level: augmentWithReview(reportData.engagement_level),
      key_barriers: reportData.key_barriers?.map(augmentWithReview) || [],
      pending_actions: reportData.pending_actions?.map(augmentWithReview) || [],
      risk_flags: reportData.risk_flags?.map(augmentWithReview) || [],
      recommended_next_action: augmentWithReview(reportData.recommended_next_action),
      _verification: reportData._verification,
    });

    await newReport.save();
    res.json(newReport);
  } catch (error) {
    console.error("Analyze error:", error);
    res.status(500).json({ error: 'Internal server error during analysis' });
  }
});

app.get('/api/reports/:id', async (req: Request, res: Response): Promise<any> => {
  try {
    const report = await Report.findById(req.params.id).populate('conversationId');
    if (!report) return res.status(404).json({ error: 'Report not found' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

app.get('/api/reports', async (req: Request, res: Response) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 }).populate('conversationId');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

app.patch('/api/reports/:id/findings/:findingKey', async (req: Request, res: Response): Promise<any> => {
  try {
    const { id, findingKey } = req.params;
    const { action, newText, index } = req.body;
    
    const report: any = await Report.findById(id);
    if (!report) return res.status(404).json({ error: 'Report not found' });

    const findingKeyStr = findingKey as string;
    let target = index !== undefined ? report[findingKeyStr][index] : report[findingKeyStr];
    if (!target) return res.status(404).json({ error: 'Finding not found' });

    if (action === 'approve') {
      target.review_status = 'approved';
    } else if (action === 'edit') {
      target.review_status = 'approved';
      target.provenance = 'confirmed';
      if (target.text !== undefined) target.text = newText;
      else if (target.details !== undefined) target.details = newText;
      else if (target.summary !== undefined) target.summary = newText;
      else if (target.barrier !== undefined) target.barrier = newText;
      else if (target.rationale !== undefined) target.rationale = newText;
    } else if (action === 'reject') {
      target.review_status = 'rejected';
    }

    report.markModified(findingKeyStr);
    await report.save();
    res.json(report);
  } catch (error) {
    console.error("Patch error:", error);
    res.status(500).json({ error: 'Failed to update finding' });
  }
});

async function startServer() {
  let mongoUri = process.env.MONGODB_URI;
  if (!mongoUri || mongoUri.includes('localhost')) {
    const mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
    console.log('Using In-Memory MongoDB:', mongoUri);
  } else {
    console.log('Using MongoDB URI from env');
  }

  await mongoose.connect(mongoUri as string);
  console.log('MongoDB connected');

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

startServer().catch(console.error);
