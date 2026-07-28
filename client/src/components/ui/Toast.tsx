import { useEffect, useState } from 'react';
import { Check, AlertCircle, Info } from 'lucide-react';
import { cn } from '../utils';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastData {
  id: string;
  type: ToastType;
  message: string;
}

const toastIcons: Record<ToastType, React.ReactNode> = {
  success: <Check className="w-4 h-4 text-accent-forest" />,
  error: <AlertCircle className="w-4 h-4 text-accent-clay" />,
  warning: <AlertCircle className="w-4 h-4 text-accent-amber" />,
  info: <Info className="w-4 h-4 text-accent-slate" />,
};

const toastStyles: Record<ToastType, string> = {
  success: 'border-accent-forest-border bg-accent-forest-bg text-ink',
  error: 'border-accent-clay-border bg-accent-clay-bg text-ink',
  warning: 'border-accent-amber-border bg-accent-amber-bg text-ink',
  info: 'border-accent-slate-border bg-accent-slate-bg text-ink',
};

let _listeners: Array<(toasts: ToastData[]) => void> = [];
let _toasts: ToastData[] = [];

function notify(type: ToastType, message: string) {
  const id = Math.random().toString(36).slice(2);
  _toasts = [..._toasts, { id, type, message }];
  _listeners.forEach((l) => l(_toasts));

  setTimeout(() => {
    _toasts = _toasts.filter((t) => t.id !== id);
    _listeners.forEach((l) => l(_toasts));
  }, 3500);
}

export const toast = {
  success: (msg: string) => notify('success', msg),
  error: (msg: string) => notify('error', msg),
  warning: (msg: string) => notify('warning', msg),
  info: (msg: string) => notify('info', msg),
};

function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    _listeners.push(setToasts);
    return () => {
      _listeners = _listeners.filter((l) => l !== setToasts);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'pointer-events-auto flex items-center gap-3 px-4 py-3 border rounded-[var(--radius-lg)] shadow-elevated animate-fade-in min-w-[280px] max-w-[400px]',
            toastStyles[t.type],
          )}
        >
          {toastIcons[t.type]}
          <p className="text-xs font-medium text-ink flex-1">{t.message}</p>
        </div>
      ))}
    </div>
  );
}

export { ToastContainer };
