import { cn } from '../utils';

interface SkeletonProps {
  className?: string;
  count?: number;
}

function Skeleton({ className, count = 1 }: SkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={cn('skeleton h-4 w-full', className)} />
      ))}
    </>
  );
}

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn('bg-bg-elevated border border-border-default rounded-[var(--radius-lg)] p-5 space-y-4', className)}>
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-20" />
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-6 w-16 rounded-[var(--radius-sm)]" />
        <Skeleton className="h-6 w-20 rounded-[var(--radius-sm)]" />
      </div>
    </div>
  );
}

export { Skeleton, SkeletonCard };
