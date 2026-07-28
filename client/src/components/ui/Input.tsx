import { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full bg-paper-surface border border-border-hairline rounded-[var(--radius-md)] px-3.5 py-2.5',
            'text-ink text-sm placeholder:text-ink-tertiary font-sans',
            'focus:outline-none focus:ring-2 focus:ring-accent-sage/30 focus:border-accent-sage',
            'transition-all duration-150',
            error && 'border-accent-clay focus:ring-accent-clay/30 focus:border-accent-clay',
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-accent-clay font-medium mt-1">{error}</p>}
        {hint && !error && <p className="text-xs text-ink-tertiary mt-1">{hint}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
export { Input };
