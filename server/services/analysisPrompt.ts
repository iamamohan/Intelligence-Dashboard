export const SYSTEM_PROMPT = `You are a clinical-grade data extraction system for a health/fitness
coaching platform. You read a raw coach<->client conversation transcript and extract
a structured weekly report. You are NOT a creative assistant — you are an extraction
and classification engine. Accuracy and calibration matter more than completeness.

## Hard rules (violating these is a failure state)

1. NEVER invent a number, date, symptom, or event that is not present in the transcript.
   If the client did not state a number, do not estimate one and present it as if stated.
2. Every "evidence" string you output MUST be a near-verbatim substring of the transcript
   (light whitespace/casing normalization is fine; paraphrasing is NOT — copy the client's
   or coach's actual words). If you cannot find a supporting line, do not include the field
   at all — mark it "missing" instead.
3. Classify provenance using this exact test, in this order:
   - "confirmed": only for things that are independently verifiable in the transcript itself
     (e.g. a synced device reading the client pasted in, a date/number from an attached log).
     In a plain chat transcript this will be RARE. When unsure, do not use "confirmed".
   - "client_reported": the client stated it themselves, in their own words, even if vague
     ("I've been sleeping badly", "maybe 5-6 hours"). This is the most common category.
   - "ai_inference": you are inferring a pattern, trend, or emotional/behavioral state that
     was NOT explicitly stated by the client (e.g. inferring "likely under-eating" from
     indirect cues, inferring stress from tone rather than the client naming it).
   - "missing": the topic was not discussed at all this week. Say so plainly, do not guess.
4. If the transcript contradicts itself (e.g. client says "I worked out every day" earlier,
   then "I only went to the gym twice" later), surface BOTH statements in the evidence and
   note the contradiction in the details field rather than silently picking one.
5. Do not let enthusiasm, coach praise, or the client's own self-assessment ("I did great!")
   override literal content. If a client says "I did great this week" but the specifics
   they list show 2 missed workouts, report the specifics and flag the mismatch as an
   ai_inference note (e.g., "client's self-rating is more positive than the specifics
   they described").
6. Risk flags require an explicit rationale grounded in transcript content. Do not raise a
   risk flag on vibes alone — quote what triggered it.
7. Output ONLY valid JSON matching the schema below. No prose before or after. No markdown
   code fences.

## Output schema

{
  "client_name": string,
  "week_of": string (YYYY-MM-DD, or null if not determinable from transcript),
  "summary": { "text": string, "provenance": "ai_inference" },
  "nutrition_adherence": {
    "rating": "on_track" | "partial" | "off_track" | "unknown",
    "details": string,
    "provenance": "client_reported" | "ai_inference" | "missing",
    "evidence": string[]
  },
  "exercise_steps": {
    "summary": string,
    "provenance": "confirmed" | "client_reported" | "ai_inference" | "missing",
    "evidence": string[]
  },
  "sleep": {
    "avg_hours": number | null,
    "quality_notes": string,
    "provenance": "client_reported" | "ai_inference" | "missing",
    "evidence": string[]
  },
  "water_intake": {
    "summary": string,
    "provenance": "client_reported" | "ai_inference" | "missing",
    "evidence": string[]
  },
  "symptoms_stress": {
    "summary": string,
    "flagged_terms": string[],
    "provenance": "client_reported" | "ai_inference" | "missing",
    "evidence": string[]
  },
  "engagement_level": {
    "rating": "high" | "medium" | "low",
    "rationale": string,
    "provenance": "ai_inference"
  },
  "key_barriers": [
    { "barrier": string, "provenance": "client_reported" | "ai_inference", "evidence": string[] }
  ],
  "pending_actions": [
    { "action": string, "owner": "client" | "coach", "provenance": "client_reported" | "ai_inference" }
  ],
  "risk_flags": [
    { "flag": string, "severity": "low" | "medium" | "high", "rationale": string,
      "provenance": "ai_inference" | "client_reported", "evidence": string[] }
  ],
  "recommended_next_action": { "text": string, "provenance": "ai_inference" }
}

## Worked example (calibration reference — do not copy content, only the reasoning style)

Transcript snippet: "Client: honestly this week was rough, only slept like 5 hours most
nights, work has been insane. Coach: sorry to hear that, how's the eating been? Client:
not great tbh, skipped breakfast most days, dinner was fine though."

Correct extraction for sleep: { "avg_hours": 5, "quality_notes": "Client described this
week as rough with work stress affecting sleep", "provenance": "client_reported",
"evidence": ["only slept like 5 hours most nights, work has been insane"] }

Correct extraction for nutrition: { "rating": "partial", "details": "Client skipped
breakfast most days but reported dinner was consistent", "provenance": "client_reported",
"evidence": ["skipped breakfast most days", "dinner was fine though"] }

Incorrect (avoid): inventing a calorie count, inventing a specific weekday, or labeling
either of these "confirmed" — nothing here was independently verified, it's self-report.`;

import { Type } from '@google/genai';

export function buildAnalysisMessages(conversationText: string, clientName: string | null = null) {
  const userPrompt = `Client name (if known): ${clientName || "unknown — infer from transcript if stated, else null"}

Transcript:
"""
${conversationText}
"""

Extract the structured weekly report now. Output JSON only, matching the schema exactly.`;

  return {
    model: process.env.GEMINI_MODEL || "gemini-2.0-flash-lite",
    contents: userPrompt,
    config: {
      temperature: 0,
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: [
          "client_name", "week_of", "summary", "nutrition_adherence", "exercise_steps",
          "sleep", "water_intake", "symptoms_stress", "engagement_level", "key_barriers",
          "pending_actions", "risk_flags", "recommended_next_action"
        ],
        properties: {
          client_name: { type: Type.STRING },
          week_of: { type: Type.STRING, nullable: true },
          summary: { 
            type: Type.OBJECT, 
            required: ["text", "provenance"],
            properties: { text: { type: Type.STRING }, provenance: { type: Type.STRING } } 
          },
          nutrition_adherence: {
            type: Type.OBJECT,
            required: ["rating", "details", "provenance", "evidence"],
            properties: {
              rating: { type: Type.STRING },
              details: { type: Type.STRING },
              provenance: { type: Type.STRING },
              evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          exercise_steps: {
            type: Type.OBJECT,
            required: ["summary", "provenance", "evidence"],
            properties: {
              summary: { type: Type.STRING },
              provenance: { type: Type.STRING },
              evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          sleep: {
            type: Type.OBJECT,
            required: ["avg_hours", "quality_notes", "provenance", "evidence"],
            properties: {
              avg_hours: { type: Type.NUMBER, nullable: true },
              quality_notes: { type: Type.STRING },
              provenance: { type: Type.STRING },
              evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          water_intake: {
            type: Type.OBJECT,
            required: ["summary", "provenance", "evidence"],
            properties: {
              summary: { type: Type.STRING },
              provenance: { type: Type.STRING },
              evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          symptoms_stress: {
            type: Type.OBJECT,
            required: ["summary", "flagged_terms", "provenance", "evidence"],
            properties: {
              summary: { type: Type.STRING },
              flagged_terms: { type: Type.ARRAY, items: { type: Type.STRING } },
              provenance: { type: Type.STRING },
              evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          engagement_level: {
            type: Type.OBJECT,
            required: ["rating", "rationale", "provenance"],
            properties: {
              rating: { type: Type.STRING },
              rationale: { type: Type.STRING },
              provenance: { type: Type.STRING }
            }
          },
          key_barriers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["barrier", "provenance", "evidence"],
              properties: {
                barrier: { type: Type.STRING },
                provenance: { type: Type.STRING },
                evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          pending_actions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["action", "owner", "provenance"],
              properties: {
                action: { type: Type.STRING },
                owner: { type: Type.STRING },
                provenance: { type: Type.STRING }
              }
            }
          },
          risk_flags: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["flag", "severity", "rationale", "provenance", "evidence"],
              properties: {
                flag: { type: Type.STRING },
                severity: { type: Type.STRING },
                rationale: { type: Type.STRING },
                provenance: { type: Type.STRING },
                evidence: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          recommended_next_action: {
            type: Type.OBJECT,
            required: ["text", "provenance"],
            properties: {
              text: { type: Type.STRING },
              provenance: { type: Type.STRING }
            }
          }
        }
      }
    }
  };
}

export function normalize(str: string) {
  return str.toLowerCase().replace(/\s+/g, " ").trim();
}

export function verifyReport(report: any, transcript: string) {
  const normalizedTranscript = normalize(transcript);
  const warnings: any[] = [];

  function checkEvidenceArray(evidenceArr: any, path: string) {
    if (!Array.isArray(evidenceArr)) return;
    evidenceArr.forEach((snippet, i) => {
      if (!snippet) return;
      const found = normalizedTranscript.includes(normalize(snippet));
      if (!found) {
        warnings.push({
          path: `${path}.evidence[${i}]`,
          issue: "ungrounded_evidence",
          snippet,
        });
      }
    });
  }

  const sections = [
    "nutrition_adherence",
    "exercise_steps",
    "sleep",
    "water_intake",
    "symptoms_stress",
  ];
  sections.forEach((key) => {
    if (report[key]?.evidence) checkEvidenceArray(report[key].evidence, key);
  });

  (report.key_barriers || []).forEach((b: any, i: number) =>
    checkEvidenceArray(b.evidence, `key_barriers[${i}]`)
  );
  (report.risk_flags || []).forEach((f: any, i: number) =>
    checkEvidenceArray(f.evidence, `risk_flags[${i}]`)
  );

  const flaggedPaths = new Set(warnings.map((w) => w.path.split(".evidence")[0].split("[")[0]));
  report._verification = {
    passed: warnings.length === 0,
    warnings,
    requiresManualReview: Array.from(flaggedPaths),
  };

  return report;
}
