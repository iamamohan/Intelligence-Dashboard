import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-sage text-white hover:bg-accent-sage-hover shadow-paper active:scale-[0.99]',
  secondary:
    'bg-paper-surface text-ink border border-border-hairline hover:bg-paper-subtle hover:border-border-strong active:scale-[0.99]',
  ghost:
    'text-ink-muted hover:text-ink hover:bg-paper-subtle',
  destructive:
    'bg-accent-clay text-white hover:bg-accent-clay/90 shadow-paper active:scale-[0.99]',
  outline:
    'border border-accent-sage text-accent-sage hover:bg-accent-sage-subtle active:scale-[0.99]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-[var(--radius-md)] font-medium',
  md: 'h-10 px-4 text-sm gap-2 rounded-[var(--radius-md)] font-medium',
  lg: 'h-11 px-5 text-base gap-2 rounded-[var(--radius-lg)] font-medium',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, icon, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-150 cursor-pointer',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
export { Button };
export type { ButtonProps };
