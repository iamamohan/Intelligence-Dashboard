import type { HTMLAttributes } from 'react';
import { cn } from '../utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'danger' | 'success';
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
}

function Card({ className, variant = 'default', padding = 'md', hover = false, children, ...props }: CardProps) {
  const variantStyles = {
    default: 'bg-paper-surface border-border-hairline shadow-paper',
    elevated: 'bg-paper-surface border-border-strong shadow-elevated',
    danger: 'bg-accent-clay-bg border-accent-clay-border border-l-4 border-l-accent-clay',
    success: 'bg-accent-forest-bg border-accent-forest-border',
  };

  const paddingStyles = {
    sm: 'p-3.5',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border transition-all duration-200',
        variantStyles[variant],
        paddingStyles[padding],
        hover && 'hover:border-border-strong hover:bg-paper-subtle cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Card };
