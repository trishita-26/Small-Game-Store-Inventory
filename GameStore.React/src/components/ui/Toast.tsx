import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import type { ToastMessage } from '../../types';

const iconMap = {
  success: <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />,
  error:   <XCircle      className="h-5 w-5 text-rose-400 shrink-0" />,
  info:    <Info         className="h-5 w-5 text-blue-400 shrink-0" />,
};

const bgMap = {
  success: 'border-emerald-500/40 bg-emerald-950/70',
  error:   'border-rose-500/40 bg-rose-950/70',
  info:    'border-blue-500/40 bg-blue-950/70',
};

function ToastItem({ toast }: { toast: ToastMessage }) {
  const { dismiss } = useToast();

  return (
    <div
      className={`flex items-start gap-3 min-w-72 max-w-sm rounded-xl border px-4 py-3.5
                  shadow-2xl backdrop-blur-md animate-slide-up ${bgMap[toast.type]}`}
      role="alert"
    >
      {iconMap[toast.type]}
      <p className="flex-1 text-sm text-slate-100 leading-snug">{toast.message}</p>
      <button
        onClick={() => dismiss(toast.id)}
        className="shrink-0 text-slate-400 hover:text-slate-200 transition-colors"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useToast();

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} />
        </div>
      ))}
    </div>
  );
}
