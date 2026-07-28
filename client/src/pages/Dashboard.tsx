import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getReport, updateFinding } from '../api';
import { 
  Badge, 
  Button, 
  Card, 
  Modal, 
  SkeletonCard, 
  toast 
} from '../components/ui';
import { 
  AlertCircle, 
  Check, 
  Edit3, 
  X, 
  ArrowLeft, 
  Quote, 
  ChevronDown, 
  ChevronUp, 
  Download,
  Calendar,
  User
} from 'lucide-react';

interface FindingCardProps {
  title: string;
  data: any;
  findingKey: string;
  index?: number;
  onUpdate: (findingKey: string, payload: any) => Promise<void>;
  isRisk?: boolean;
  needsReview?: boolean;
}

function FindingCard({ title, data, findingKey, index, onUpdate, isRisk = false, needsReview = false }: FindingCardProps) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState('');
  const [evidenceExpanded, setEvidenceExpanded] = useState(false);

  if (!data) return null;

  const mainText = data.text || data.summary || data.details || data.barrier || data.rationale || data.action || data.quality_notes || '';
  const isRejected = data.review_status === 'rejected';
  const isApproved = data.review_status === 'approved';
  const isMissing = data.provenance === 'missing';

  const handleApprove = async () => {
    try {
      await onUpdate(findingKey, { action: 'approve', index });
      toast.success(`Approved "${title}"`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleReject = async () => {
    try {
      await onUpdate(findingKey, { action: 'reject', index });
      toast.warning(`Rejected "${title}"`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleEditSave = async () => {
    if (!editVal.trim()) return;
    try {
      await onUpdate(findingKey, { action: 'edit', newText: editVal, index });
      setEditing(false);
      toast.success(`Updated "${title}"`);
    } catch {
      toast.error('Failed to save edits');
    }
  };

  if (isRejected) {
    return (
      <Card variant="default" padding="sm" className="opacity-40 line-through bg-paper-subtle border-border-hairline">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-ink-tertiary">{title} (Rejected)</span>
          <Badge variant="rejected" />
        </div>
      </Card>
    );
  }

  return (
    <Card
      variant={isRisk ? 'danger' : isApproved ? 'success' : 'elevated'}
      padding="md"
      className="space-y-4 relative group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center flex-wrap gap-2">
          <h3 className="font-serif text-lg font-bold text-ink">{title}</h3>
          {data.provenance && <Badge variant={data.provenance as any} />}
          {needsReview && !isApproved && (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-accent-amber bg-accent-amber-bg px-2 py-0.5 rounded border border-accent-amber-border">
              <AlertCircle className="w-3 h-3" /> Check Required
            </span>
          )}
        </div>

        {/* Review Controls */}
        <div className="flex items-center gap-1 bg-paper-subtle p-1 rounded-[var(--radius-md)] border border-border-hairline">
          {!isApproved ? (
            <>
              <button
                onClick={handleApprove}
                className="p-1.5 text-ink-tertiary hover:text-accent-forest hover:bg-accent-forest-bg rounded-[var(--radius-sm)] transition-colors cursor-pointer"
                title="Approve Insight"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setEditVal(mainText); setEditing(true); }}
                className="p-1.5 text-ink-tertiary hover:text-accent-sage hover:bg-accent-sage-subtle rounded-[var(--radius-sm)] transition-colors cursor-pointer"
                title="Edit Content"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={handleReject}
                className="p-1.5 text-ink-tertiary hover:text-accent-clay hover:bg-accent-clay-bg rounded-[var(--radius-sm)] transition-colors cursor-pointer"
                title="Reject Insight"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center text-xs font-mono font-bold text-accent-forest px-2 py-0.5 gap-1">
              <Check className="w-3.5 h-3.5" /> Approved
            </div>
          )}
        </div>
      </div>

      {/* Metrics Readouts */}
      {!editing && !isMissing && (data.rating || data.avg_hours !== undefined || data.severity || (data.flagged_terms && data.flagged_terms.length > 0)) && (
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {data.rating && (
            <span className="px-2 py-0.5 rounded bg-paper-subtle border border-border-hairline text-ink-muted">
              <span className="text-ink font-bold">Rating:</span> {data.rating}
            </span>
          )}
          {data.avg_hours !== undefined && data.avg_hours !== null && (
            <span className="px-2 py-0.5 rounded bg-paper-subtle border border-border-hairline text-ink-muted">
              <span className="text-accent-sage font-bold">Sleep:</span> {data.avg_hours} hrs/night
            </span>
          )}
          {data.severity && (
            <span className="px-2 py-0.5 rounded bg-accent-clay-bg text-accent-clay border border-accent-clay-border font-bold">
              Severity: {data.severity}
            </span>
          )}
          {data.flagged_terms?.map((term: string, i: number) => (
            <span key={i} className="px-2 py-0.5 rounded bg-accent-amber-bg text-accent-amber border border-accent-amber-border">
              {term}
            </span>
          ))}
        </div>
      )}

      {/* Body text */}
      <div className="text-sm text-ink leading-relaxed">
        {isMissing ? (
          <span className="italic text-ink-tertiary">Not discussed or reported in this conversation.</span>
        ) : (
          mainText
        )}
      </div>

      {/* Verbatim Evidence Section */}
      {data.evidence && data.evidence.length > 0 && !isMissing && (
        <div className="pt-3 border-t border-border-hairline space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-ink-tertiary flex items-center gap-1">
              <Quote className="w-3 h-3 text-accent-sage" /> Verbatim Quote Evidence
            </span>
            {data.evidence.length > 1 && (
              <button
                onClick={() => setEvidenceExpanded(!evidenceExpanded)}
                className="text-[10px] font-mono font-bold text-accent-sage hover:underline flex items-center gap-1 cursor-pointer"
              >
                {evidenceExpanded ? (
                  <>Show Less <ChevronUp className="w-3 h-3" /></>
                ) : (
                  <>+{data.evidence.length - 1} more quotes <ChevronDown className="w-3 h-3" /></>
                )}
              </button>
            )}
          </div>

          <div className="space-y-1.5 font-mono text-xs text-ink-muted">
            {(evidenceExpanded ? data.evidence : data.evidence.slice(0, 1)).map((quote: string, i: number) => (
              <div key={i} className="p-2 rounded bg-paper-subtle border-l-2 border-l-accent-sage italic">
                "{quote}"
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inline Edit Modal */}
      <Modal
        open={editing}
        onClose={() => setEditing(false)}
        title={`Edit ${title}`}
      >
        <div className="space-y-4">
          <p className="text-xs text-text-muted">
            Saving edits updates this insight to <strong>Confirmed Fact</strong> status.
          </p>
          <textarea
            rows={5}
            className="w-full bg-paper-subtle border border-border-hairline rounded-[var(--radius-md)] p-3 text-sm font-sans text-ink focus:outline-none focus:ring-2 focus:ring-accent-sage/30 focus:border-accent-sage"
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleEditSave}>
              Save & Approve
            </Button>
          </div>
        </div>
      </Modal>
    </Card>
  );
}

export function DashboardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchReport = async () => {
    try {
      const data = await getReport(id!);
      setReport(data);
    } catch (e) {
      console.error(e);
      toast.error('Failed to load intelligence report');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [id]);

  const handleUpdate = async (findingKey: string, payload: any) => {
    await updateFinding(report._id, findingKey, payload);
    fetchReport();
  };

  const checkNeedsReview = (key: string) => {
    return report?._verification?.requiresManualReview?.includes(key) || false;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-paper pt-24 pb-16 px-6 max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="skeleton h-8 w-64" />
            <div className="skeleton h-4 w-40" />
          </div>
          <div className="skeleton h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-paper pt-32 text-center">
        <h2 className="font-serif text-xl font-bold text-ink mb-4">Report Not Found</h2>
        <Link to="/upload">
          <Button variant="secondary">Upload New Report</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper pt-24 pb-20 px-6 max-w-7xl mx-auto space-y-10 font-sans">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border-hairline">
        <div>
          <button
            onClick={() => navigate('/upload')}
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-ink-tertiary hover:text-ink mb-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Upload
          </button>
          <h1 className="font-serif text-3xl font-bold text-ink tracking-tight flex items-center gap-3">
            Client Intelligence Report
          </h1>
          <div className="flex items-center gap-4 text-xs font-mono text-ink-muted mt-2">
            <span className="flex items-center gap-1.5 font-bold text-ink">
              <User className="w-3.5 h-3.5 text-accent-sage" /> {report.client_name}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-ink-tertiary" /> Week of {report.week_of}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {report._verification && !report._verification.passed && (
            <div className="px-3 py-1.5 rounded-[var(--radius-md)] bg-accent-amber-bg border border-accent-amber-border text-accent-amber text-xs font-mono font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> Hallucination Risk Warning
            </div>
          )}
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            <Download className="w-3.5 h-3.5 mr-1" /> Export PDF
          </Button>
        </div>
      </header>

      {/* Section 1: Executive Summary */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline pb-2">
          <h2 className="font-serif text-xl font-bold text-ink">Executive Summary</h2>
          <span className="text-xs font-mono text-ink-tertiary">Weekly Progress Overview</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FindingCard
            title="Weekly Summary"
            data={report.summary}
            findingKey="summary"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('summary')}
          />
          <FindingCard
            title="Recommended Next Action"
            data={report.recommended_next_action}
            findingKey="recommended_next_action"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('recommended_next_action')}
          />
        </div>
      </section>

      {/* Section 2: Clinical Risk Flags */}
      <section className="space-y-4 bg-accent-clay-bg/30 p-6 rounded-[var(--radius-xl)] border border-accent-clay-border">
        <div className="flex items-center justify-between border-b border-accent-clay-border pb-3">
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-accent-clay" /> Clinical Risk Flags
          </h2>
          <span className="text-xs font-mono font-bold text-accent-clay uppercase tracking-wider">High Priority Intervention</span>
        </div>

        {report.risk_flags?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {report.risk_flags.map((flag: any, i: number) => (
              <FindingCard
                key={i}
                title={`Risk Indicator ${i + 1}`}
                data={flag}
                findingKey="risk_flags"
                index={i}
                onUpdate={handleUpdate}
                isRisk={true}
                needsReview={checkNeedsReview('risk_flags')}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-[var(--radius-lg)] bg-paper-surface border border-border-hairline text-center text-xs text-ink-muted flex flex-col items-center gap-2">
            <Check className="w-6 h-6 text-accent-forest" />
            <span className="font-serif text-sm font-bold text-ink">No clinical risk flags detected this week.</span>
          </div>
        )}
      </section>

      {/* Section 3: Core Health Metrics */}
      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-ink border-b border-border-hairline pb-2">Core Health Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FindingCard
            title="Nutrition Adherence"
            data={report.nutrition_adherence}
            findingKey="nutrition_adherence"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('nutrition_adherence')}
          />
          <FindingCard
            title="Exercise & Steps"
            data={report.exercise_steps}
            findingKey="exercise_steps"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('exercise_steps')}
          />
          <FindingCard
            title="Sleep Quality"
            data={report.sleep}
            findingKey="sleep"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('sleep')}
          />
          <FindingCard
            title="Water Intake"
            data={report.water_intake}
            findingKey="water_intake"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('water_intake')}
          />
        </div>
      </section>

      {/* Section 4: Well-being & Engagement */}
      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-ink border-b border-border-hairline pb-2">Well-Being & Engagement</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FindingCard
            title="Symptoms & Stress"
            data={report.symptoms_stress}
            findingKey="symptoms_stress"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('symptoms_stress')}
          />
          <FindingCard
            title="Engagement Level"
            data={report.engagement_level}
            findingKey="engagement_level"
            onUpdate={handleUpdate}
            needsReview={checkNeedsReview('engagement_level')}
          />
        </div>
      </section>

      {/* Section 5: Action Items & Barriers */}
      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-ink border-b border-border-hairline pb-2">Barriers & Pending Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {report.key_barriers?.map((b: any, i: number) => (
            <FindingCard
              key={i}
              title={`Key Barrier ${i + 1}`}
              data={b}
              findingKey="key_barriers"
              index={i}
              onUpdate={handleUpdate}
              needsReview={checkNeedsReview('key_barriers')}
            />
          ))}
          {report.pending_actions?.map((pa: any, i: number) => (
            <FindingCard
              key={i}
              title={`Action for ${pa.owner || 'Coach'}`}
              data={pa}
              findingKey="pending_actions"
              index={i}
              onUpdate={handleUpdate}
              needsReview={checkNeedsReview('pending_actions')}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
