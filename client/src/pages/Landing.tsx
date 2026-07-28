import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  BrainCircuit, 
  Activity, 
  Zap, 
  Eye, 
  Sliders,
  Check,
  Star,
  ChevronRight
} from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';
import { TranscriptInspector } from '../components/TranscriptInspector';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-accent-sage/20 selection:text-accent-sage font-sans">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 max-w-6xl mx-auto text-center">
        {/* Plain hairline tag - NO SPARKLE ICON */}
        <div className="inline-block px-3 py-1 rounded-[var(--radius-sm)] bg-paper-subtle border border-border-hairline text-ink-muted text-xs font-mono font-medium uppercase tracking-wider mb-6 animate-fade-in">
          CLINICAL INTELLIGENCE PLATFORM
        </div>

        {/* Serif Display Headline - NO GRADIENT TEXT */}
        <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-ink max-w-4xl mx-auto leading-[1.15] mb-6">
          Turn Raw Client Conversations into Evidence-Backed Insights
        </h1>

        {/* Quiet Body Subtitle */}
        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          ProgressIQ extracts nutrition, sleep, symptoms, and risk flags from coaching transcripts — with verbatim quote verification and 1-click coach approval.
        </p>

        {/* SINGLE Primary CTA Button - NO DUAL BUTTON ROW */}
        <div className="flex justify-center mb-16">
          <Link to="/upload">
            <Button size="lg" className="px-8 shadow-paper text-base">
              Try the Prototype <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Signature Element: Interactive Transcript Inspector */}
        <div className="mb-8">
          <TranscriptInspector />
        </div>
      </section>

      {/* Trust & Proof Section */}
      <section className="py-12 border-y border-border-hairline bg-paper-surface">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center font-mono">
          <div>
            <div className="text-3xl font-bold text-ink mb-1">90%</div>
            <div className="text-xs text-ink-tertiary font-sans">Time Saved Per Transcript</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent-forest mb-1">100%</div>
            <div className="text-xs text-ink-tertiary font-sans">Quote Provenance Auditability</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent-slate mb-1">4-Way</div>
            <div className="text-xs text-ink-tertiary font-sans">Classification System</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent-clay mb-1">0%</div>
            <div className="text-xs text-ink-tertiary font-sans">Unchecked AI Assumptions</div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-ink-tertiary">Product Architecture</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-2 mb-4">Built for Clinical Rigor</h2>
          <p className="text-text-muted text-sm leading-relaxed">
            Designed for health coaches and functional practitioners who require full auditability before integrating AI insights into client care plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card padding="lg" hover className="flex flex-col">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-accent-sage-subtle text-accent-sage flex items-center justify-center mb-5 border border-accent-sage-border">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink mb-2">Google Gemini AI Extraction</h3>
            <p className="text-sm text-text-muted leading-relaxed flex-1">
              Supports raw Whatsapp transcripts, Zoom call notes, PDF progress summaries, and Word documents. Automatically maps metrics into structured schema.
            </p>
          </Card>

          <Card padding="lg" hover className="flex flex-col">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-accent-forest-bg text-accent-forest flex items-center justify-center mb-5 border border-accent-forest-border">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink mb-2">Verbatim Quote Verification</h3>
            <p className="text-sm text-text-muted leading-relaxed flex-1">
              Every extracted finding is anchored directly to the exact phrase uttered by the client. Eliminates black-box summary errors.
            </p>
          </Card>

          <Card padding="lg" hover className="flex flex-col">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-paper-subtle text-ink flex items-center justify-center mb-5 border border-border-strong">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink mb-2">Human-in-the-Loop Workflow</h3>
            <p className="text-sm text-text-muted leading-relaxed flex-1">
              Maintain full clinical authority with 1-click Approve, inline text editing, or instant Reject controls on every single data point.
            </p>
          </Card>

          <Card padding="lg" hover className="flex flex-col">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-accent-clay-bg text-accent-clay flex items-center justify-center mb-5 border border-accent-clay-border">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink mb-2">Clinical Risk Identification</h3>
            <p className="text-sm text-text-muted leading-relaxed flex-1">
              Automatically flags severe sleep deprivation, dizziness, high stress, or recurring compliance barriers in dedicated high-priority cards.
            </p>
          </Card>

          <Card padding="lg" hover className="flex flex-col">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-accent-slate-bg text-accent-slate flex items-center justify-center mb-5 border border-accent-slate-border">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink mb-2">4-Way Provenance Badges</h3>
            <p className="text-sm text-text-muted leading-relaxed flex-1">
              Classifies findings into <Badge variant="confirmed">Confirmed Fact</Badge>, <Badge variant="client_reported">Client Reported</Badge>, <Badge variant="ai_inference">AI Inference</Badge>, or <Badge variant="missing">Missing Info</Badge>.
            </p>
          </Card>

          <Card padding="lg" hover className="flex flex-col">
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-accent-sage-subtle text-accent-sage flex items-center justify-center mb-5 border border-accent-sage-border">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink mb-2">Automated Action Items</h3>
            <p className="text-sm text-text-muted leading-relaxed flex-1">
              Extracts pending follow-ups with clear ownership tags (Coach vs Client) and prioritizes next steps for your upcoming consultation.
            </p>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 max-w-6xl mx-auto border-t border-border-hairline">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-ink-tertiary">Simple Process</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-2 mb-4">4 Steps to Client Intelligence</h2>
          <p className="text-text-muted text-sm">From raw conversation transcript to validated dashboard report.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Upload Transcript', desc: 'Drop in a PDF note, DOCX file, or paste raw text from Zoom/WhatsApp.' },
            { step: '02', title: 'Gemini AI Processing', desc: 'Google Gemini extracts sleep, nutrition, water, symptoms, and risk flags.' },
            { step: '03', title: 'Quote Mapping', desc: 'ProgressIQ links every output to the exact verbatim sentence from the client.' },
            { step: '04', title: 'Coach Validation', desc: 'Approve, edit, or reject insights before exporting the final summary.' }
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-[var(--radius-lg)] bg-paper-surface border border-border-hairline shadow-paper flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-bold text-accent-sage mb-4">{item.step}</div>
                <h4 className="font-serif text-lg font-bold text-ink mb-2">{item.title}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-6xl mx-auto border-t border-border-hairline bg-paper-surface">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-ink-tertiary">Practitioner Reviews</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-2 mb-4">Trusted by Health Professionals</h2>
          <p className="text-text-muted text-sm">See how coaches use ProgressIQ to streamline client management.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "ProgressIQ saves me over 20 minutes per client call. The quote verification gives me complete confidence that the AI isn't hallucinating details.",
              author: "Dr. Elena Rostova",
              role: "Functional Medicine Practitioner",
            },
            {
              quote: "The 4-way provenance badges are brilliant. I can instantly differentiate between explicit client statements and AI inferences.",
              author: "Marcus Vance",
              role: "Performance & Nutrition Specialist",
            },
            {
              quote: "The human-in-the-loop review workflow is exactly what clinical practice needs. I approve or edit every item before adding to client records.",
              author: "Priya Sharma",
              role: "Holistic Health Director",
            }
          ].map((t, idx) => (
            <Card key={idx} className="flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-accent-amber mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-text-muted leading-relaxed italic mb-6">"{t.quote}"</p>
              </div>
              <div className="border-t border-border-hairline pt-4">
                <div className="font-serif font-bold text-ink text-sm">{t.author}</div>
                <div className="text-xs text-ink-tertiary">{t.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 max-w-6xl mx-auto border-t border-border-hairline">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-ink-tertiary">Transparent Pricing</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-2 mb-4">Simple Plans for Every Practice</h2>
          <p className="text-text-muted text-sm">Start free with the prototype, upgrade as your client roster grows.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold uppercase text-ink-tertiary mb-2">Prototype Access</div>
              <div className="text-4xl font-serif font-bold text-ink mb-2">$0 <span className="text-xs font-sans font-normal text-ink-tertiary">/ forever</span></div>
              <p className="text-xs text-text-muted mb-6">Test the extraction and human review workflow on sample data.</p>
              <ul className="space-y-3 text-xs text-text-muted mb-8 font-sans">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Unlimited PDF / DOCX uploads</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Full Gemini AI Analysis</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> 4-Way Provenance Badges</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Human review controls</li>
              </ul>
            </div>
            <Link to="/upload">
              <Button variant="secondary" className="w-full">Try Prototype</Button>
            </Link>
          </Card>

          <Card variant="elevated" className="flex flex-col justify-between border-accent-sage relative">
            <div className="absolute -top-3 right-6 bg-accent-sage text-white text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-0.5 rounded-full">
              Recommended
            </div>
            <div>
              <div className="text-xs font-mono font-bold uppercase text-accent-sage mb-2">Pro Practitioner</div>
              <div className="text-4xl font-serif font-bold text-ink mb-2">$49 <span className="text-xs font-sans font-normal text-ink-tertiary">/ month</span></div>
              <p className="text-xs text-text-muted mb-6">Designed for active coaches managing up to 30 active clients.</p>
              <ul className="space-y-3 text-xs text-text-muted mb-8 font-sans">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Everything in Prototype</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Client History & Trends</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Export PDF Client Summaries</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Custom Risk Triggers</li>
              </ul>
            </div>
            <Link to="/upload">
              <Button className="w-full">Start 14-Day Trial</Button>
            </Link>
          </Card>

          <Card className="flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold uppercase text-ink-tertiary mb-2">Clinic & Practice</div>
              <div className="text-4xl font-serif font-bold text-ink mb-2">$149 <span className="text-xs font-sans font-normal text-ink-tertiary">/ month</span></div>
              <p className="text-xs text-text-muted mb-6">For multi-coach clinics needing team access and EHR integrations.</p>
              <ul className="space-y-3 text-xs text-text-muted mb-8 font-sans">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Unlimited Clients & Coaches</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Dedicated Database & BAA</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Custom EHR/EMR Integration</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-forest" /> Priority Support</li>
              </ul>
            </div>
            <Button variant="outline" className="w-full">Contact Sales</Button>
          </Card>
        </div>
      </section>

      {/* Footer Banner */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="bg-paper-surface border border-border-strong rounded-[var(--radius-xl)] p-8 md:p-12 text-center shadow-paper">
          <h2 className="font-serif text-3xl font-bold text-ink mb-4">Ready to Try Evidence-Backed Client Intelligence?</h2>
          <p className="text-text-muted max-w-xl mx-auto mb-8 text-sm leading-relaxed">
            Experience automated transcript analysis with 100% quote verification and full coach review control.
          </p>
          <Link to="/upload">
            <Button size="lg" className="px-8">
              Launch Prototype <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border-hairline bg-paper-surface text-xs text-ink-tertiary">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-accent-sage flex items-center justify-center text-white font-serif font-bold text-xs">P</div>
            <span className="font-serif font-bold text-ink">ProgressIQ</span>
            <span>— Client Intelligence Platform</span>
          </div>
          <div>
            Built with React, TypeScript & Google Gemini AI. Developed by Mohan Kumar.
          </div>
        </div>
      </footer>
    </div>
  );
}
