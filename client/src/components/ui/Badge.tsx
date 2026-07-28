import { Check, AlertCircle } from 'lucide-react';
import { cn } from '../utils';

type BadgeVariant = 'confirmed' | 'client_reported' | 'ai_inference' | 'missing' | 'approved' | 'pending' | 'rejected' | 'risk';

interface BadgeProps {
  variant: BadgeVariant;
  size?: 'sm' | 'md';
  children?: React.ReactNode;
  className?: string;
}

const badgeConfig: Record<BadgeVariant, { style: string; icon?: React.ReactNode; label: string }> = {
  confirmed: {
    style: 'bg-accent-forest-bg text-accent-forest border-accent-forest-border',
    icon: <Check className="w-3 h-3" />,
    label: 'Confirmed Fact',
  },
  client_reported: {
    style: 'bg-accent-amber-bg text-accent-amber border-accent-amber-border',
    label: 'Client Reported',
  },
  ai_inference: {
    style: 'bg-accent-slate-bg text-accent-slate border-accent-slate-border border-dashed',
    label: 'AI Inference',
  },
  missing: {
    style: 'bg-paper-subtle text-ink-tertiary border-border-hairline',
    label: 'Missing Info',
  },
  approved: {
    style: 'bg-accent-forest-bg text-accent-forest border-accent-forest-border',
    icon: <Check className="w-3 h-3" />,
    label: 'Approved',
  },
  pending: {
    style: 'bg-accent-amber-bg text-accent-amber border-accent-amber-border',
    label: 'Pending Review',
  },
  rejected: {
    style: 'bg-accent-clay-bg text-accent-clay border-accent-clay-border line-through',
    label: 'Rejected',
  },
  risk: {
    style: 'bg-accent-clay-bg text-accent-clay border-accent-clay-border font-bold',
    icon: <AlertCircle className="w-3 h-3" />,
    label: 'Risk Flag',
  },
};

function Badge({ variant, size = 'sm', children, className }: BadgeProps) {
  const config = badgeConfig[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border font-mono font-medium uppercase tracking-wider',
        size === 'sm' ? 'px-2 py-0.5 text-[10px] rounded-[var(--radius-sm)]' : 'px-2.5 py-1 text-xs rounded-[var(--radius-sm)]',
        config.style,
        className,
      )}
    >
      {config.icon}
      {children || config.label}
    </span>
  );
}

export { Badge };
export type { BadgeVariant };
