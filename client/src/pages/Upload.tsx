import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createConversation, analyzeConversation, uploadConversation } from '../api';
import { Button, Input, Dropzone, Card, toast } from '../components/ui';
import { Sparkles, AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';

const SAMPLE_TRANSCRIPT = `Coach: Hey Sarah, how was your week? 
Sarah: Hey! It was okay. I struggled a bit with my sleep, only getting about 5 hours a night because work has been super stressful with a big deadline coming up. I feel exhausted.
Coach: I'm sorry to hear that. Stress and poor sleep can really take a toll. Did you manage to stick to the meal plan?
Sarah: Mostly yes! I had chicken and rice for lunch every day, and a salad for dinner. I did have a pizza on Friday night though.
Coach: That's completely fine, balance is key. What about your workouts?
Sarah: I hit my step goal of 10,000 steps on Monday, Tuesday, and Thursday. Wednesday I was too tired and only got 4000. 
Coach: How are you feeling physically, apart from the tiredness? Any dizziness or aches?
Sarah: No aches, but I did feel a bit lightheaded on Wednesday afternoon. I don't think I drank enough water that day, maybe just two glasses.
Coach: We need to keep an eye on that water intake, especially with the stress. Let's aim for 2 liters daily next week. 
Sarah: Sounds good. I'll set a reminder on my phone.`;

export function UploadPage() {
  const [clientName, setClientName] = useState('');
  const [transcript, setTranscript] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadSampleData = () => {
    setClientName('Sarah Connor');
    setTranscript(SAMPLE_TRANSCRIPT);
    setFile(null);
    setError('');
    toast.info('Sample transcript loaded!');
  };

  const handleAnalyze = async () => {
    if (!clientName.trim()) {
      setError('Please enter a client name.');
      return;
    }
    if (!file && !transcript.trim()) {
      setError('Please either upload a document or paste a conversation transcript.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      let conv;
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('client_name', clientName);
        conv = await uploadConversation(formData);
      } else {
        conv = await createConversation({ client_name: clientName, transcript });
      }

      toast.info('Analyzing transcript with Google Gemini AI...');
      const report = await analyzeConversation(conv._id);
      toast.success('Report generated successfully!');
      navigate(`/report/${report._id}`);
    } catch (err: any) {
      console.error('Upload Error:', err);
      const errMsg = err.response?.data?.error || 'Analysis failed. Please check your network or server configuration.';
      setError(errMsg);
      toast.error('Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper pt-24 pb-16 px-6 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-2xl">
        {/* Navigation back */}
        <button 
          onClick={() => navigate('/')} 
          className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-ink-tertiary hover:text-ink mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Overview
        </button>

        {/* Main Card */}
        <Card variant="elevated" padding="lg" className="border-border-strong bg-paper-surface">
          <div className="flex items-center justify-between mb-2">
            <h1 className="font-serif text-2xl font-bold text-ink tracking-tight">New Client Analysis</h1>
            <Button variant="ghost" size="sm" onClick={loadSampleData} className="text-accent-sage hover:text-accent-sage-hover">
              <RefreshCw className="w-3.5 h-3.5 mr-1" /> Fill Sample Data
            </Button>
          </div>
          <p className="text-xs text-text-muted mb-8 leading-relaxed">
            Upload a coaching call transcript, progress note document, or paste raw text below for automated Gemini AI processing.
          </p>

          <div className="space-y-6">
            {/* Client Name Input */}
            <Input
              label="Client Name"
              placeholder="e.g. Sarah Connor"
              value={clientName}
              onChange={(e) => { setClientName(e.target.value); setError(''); }}
            />

            {/* Document Dropzone */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Upload File (PDF, DOCX, TXT)
              </label>
              <Dropzone
                file={file}
                onFileSelect={(selectedFile) => {
                  setFile(selectedFile);
                  setTranscript('');
                  setError('');
                }}
                onClear={() => setFile(null)}
              />
            </div>

            {/* Inset Divider */}
            {!file && (
              <>
                <div className="flex items-center gap-4">
                  <div className="flex-1 border-b border-border-hairline" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-tertiary">OR PASTE TRANSCRIPT</span>
                  <div className="flex-1 border-b border-border-hairline" />
                </div>

                {/* Text Area */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Raw Conversation Transcript
                  </label>
                  <textarea
                    rows={8}
                    className="w-full bg-paper-subtle border border-border-hairline rounded-[var(--radius-md)] p-3.5 text-ink font-mono text-xs focus:outline-none focus:ring-2 focus:ring-accent-sage/30 focus:border-accent-sage transition-all leading-relaxed placeholder:text-ink-tertiary"
                    placeholder="Coach: Hey how was your week?..."
                    value={transcript}
                    onChange={(e) => { setTranscript(e.target.value); setError(''); }}
                  />
                </div>
              </>
            )}

            {/* Error Card */}
            {error && (
              <div className="p-4 bg-accent-clay-bg border border-accent-clay-border rounded-[var(--radius-md)] text-xs text-accent-clay flex items-start gap-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-0.5">Analysis Failed</span>
                  {error}
                </div>
              </div>
            )}

            {/* Primary Action Button */}
            <Button
              className="w-full h-11 text-sm font-semibold shadow-paper"
              onClick={handleAnalyze}
              loading={loading}
              disabled={loading || (!clientName.trim() || (!file && !transcript.trim()))}
            >
              {loading ? 'Analyzing with Gemini AI...' : 'Generate Intelligence Report'}
            </Button>
          </div>
        </Card>

        {/* Auditability Note */}
        <div className="mt-6 text-center text-xs text-ink-tertiary flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-accent-sage" />
          <span>Every extracted metric will be matched with original verbatim quotes for verification.</span>
        </div>
      </div>
    </div>
  );
}
