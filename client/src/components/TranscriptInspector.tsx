import { useState, useEffect } from 'react';
import { Badge } from './ui';
import { Play, Pause, RotateCcw, CheckCircle2, Search } from 'lucide-react';

interface Annotation {
  lineIndex: number;
  textSnippet: string;
  badgeVariant: 'confirmed' | 'client_reported' | 'ai_inference' | 'risk';
  badgeLabel: string;
  evidence: string;
}

const annotations: Annotation[] = [
  {
    lineIndex: 1,
    textSnippet: "only getting about 5 hours a night",
    badgeVariant: "confirmed",
    badgeLabel: "Confirmed Fact",
    evidence: "Sleep Duration: 5.0 hrs (Client reported & confirmed)",
  },
  {
    lineIndex: 3,
    textSnippet: "felt a bit lightheaded on Wednesday afternoon",
    badgeVariant: "risk",
    badgeLabel: "Risk Flag",
    evidence: "Symptom: Dizziness / Potential Dehydration",
  },
  {
    lineIndex: 4,
    textSnippet: "only drank two glasses of water that day",
    badgeVariant: "client_reported",
    badgeLabel: "Client Reported",
    evidence: "Hydration Deficit: ~0.5L recorded",
  },
  {
    lineIndex: 2,
    textSnippet: "work has been super stressful with a big deadline",
    badgeVariant: "ai_inference",
    badgeLabel: "AI Inference",
    evidence: "Inferred Barrier: Occupational Stress Escalation",
  },
];

const transcriptLines = [
  { speaker: "Coach", text: "Hey Sarah, how was your week overall?" },
  { speaker: "Sarah", text: "Hey! It was okay. I struggled a bit with my sleep, only getting about 5 hours a night because work has been super stressful with a big deadline coming up." },
  { speaker: "Coach", text: "I'm sorry to hear that. Any physical symptoms like headaches or dizziness?" },
  { speaker: "Sarah", text: "No headaches, but I felt a bit lightheaded on Wednesday afternoon. I don't think I drank enough water, maybe only drank two glasses of water that day." },
  { speaker: "Coach", text: "Let's make hydration our main focus for next week. I'll add a 2L daily reminder." },
];

export function TranscriptInspector() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % annotations.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentAnno = annotations[activeStep];

  return (
    <div className="w-full max-w-4xl mx-auto rounded-[var(--radius-xl)] bg-paper-surface border border-border-strong shadow-elevated overflow-hidden text-left font-sans">
      {/* Header Bar */}
      <div className="px-5 py-3.5 bg-paper-subtle border-b border-border-hairline flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-forest animate-pulse" />
          <span className="font-mono text-xs font-semibold text-ink uppercase tracking-wider">
            Live Analysis Stream — Sarah_Connor_Checkin.txt
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-ink-tertiary">
          <Search className="w-3.5 h-3.5 text-accent-sage" />
          <span>Extracted 4 Insights</span>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="ml-3 p-1 text-ink-muted hover:text-ink cursor-pointer"
            title={isPlaying ? "Pause Stream" : "Play Stream"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setActiveStep(0)}
            className="p-1 text-ink-muted hover:text-ink cursor-pointer"
            title="Reset Animation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 bg-paper-surface">
        {/* Left Column: Transcript Document */}
        <div className="md:col-span-7 space-y-3.5 font-sans text-sm leading-relaxed">
          {transcriptLines.map((line, idx) => {
            const isTargetLine = currentAnno.lineIndex === idx;
            return (
              <div
                key={idx}
                onClick={() => {
                  const foundIdx = annotations.findIndex(a => a.lineIndex === idx);
                  if (foundIdx !== -1) {
                    setActiveStep(foundIdx);
                    setIsPlaying(false);
                  }
                }}
                className={`p-3 rounded-[var(--radius-md)] border transition-all cursor-pointer ${
                  isTargetLine
                    ? "bg-accent-sage-subtle border-accent-sage/40 shadow-paper"
                    : "bg-paper-surface border-transparent hover:bg-paper-subtle"
                }`}
              >
                <span className="font-mono text-xs font-bold text-ink-muted block mb-0.5">{line.speaker}</span>
                <span className="text-ink">
                  {isTargetLine ? (
                    <>
                      {line.text.split(currentAnno.textSnippet)[0]}
                      <mark className="bg-accent-sage/20 text-ink font-semibold px-1 rounded border-b border-accent-sage">
                        {currentAnno.textSnippet}
                      </mark>
                      {line.text.split(currentAnno.textSnippet)[1]}
                    </>
                  ) : (
                    line.text
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right Column: Live Extraction Inspector Card */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <div className="p-5 rounded-[var(--radius-lg)] bg-paper-subtle border border-border-strong space-y-4 shadow-paper transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-tertiary">
                Extracted Finding #{activeStep + 1}
              </span>
              <Badge variant={currentAnno.badgeVariant as any}>
                {currentAnno.badgeLabel}
              </Badge>
            </div>

            <div>
              <div className="text-xs text-ink-tertiary mb-1 font-mono">Matched Client Text:</div>
              <div className="font-mono text-xs text-ink font-medium bg-paper-surface p-2.5 rounded border border-border-hairline italic">
                "{currentAnno.textSnippet}"
              </div>
            </div>

            <div>
              <div className="text-xs text-ink-tertiary mb-1 font-mono">Structured Output:</div>
              <div className="text-sm font-bold text-ink flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-forest flex-shrink-0 mt-0.5" />
                <span>{currentAnno.evidence}</span>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="pt-2 border-t border-border-hairline flex items-center justify-between text-xs font-mono text-ink-tertiary">
              <span>Step {activeStep + 1} of {annotations.length}</span>
              <div className="flex gap-1">
                {annotations.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveStep(i); setIsPlaying(false); }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeStep === i ? "bg-accent-sage w-4" : "bg-border-strong"
                    }`}
                    aria-label={`Go to step ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
