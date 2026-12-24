import * as React from 'react';
import { cn } from './cn';
import { AddCircleIcon, CheckCircleIcon } from './icons';

/* ——— Toast ——— */
type ToastTone = 'default' | 'success' | 'error';
interface ToastData {
  id: number;
  message: React.ReactNode;
  tone: ToastTone;
  action?: { label: string; onClick: () => void };
}
let toastId = 0;
const listeners = new Set<(t: ToastData[]) => void>();
let toasts: ToastData[] = [];
const emit = () => listeners.forEach((l) => l(toasts));

/** Show a toast from anywhere: `toast('Saved')`, `toast.success('Sent')`, `toast.error('Failed')`. Needs one `<Toaster />` in the app. */
export function toast(message: React.ReactNode, opts: { tone?: ToastTone; duration?: number; action?: ToastData['action'] } = {}) {
  const id = ++toastId;
  toasts = [...toasts, { id, message, tone: opts.tone ?? 'default', action: opts.action }].slice(-4);
  emit();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emit();
  }, opts.duration ?? 3800);
  return id;
}
toast.success = (m: React.ReactNode, o?: { duration?: number }) => toast(m, { ...o, tone: 'success' });
toast.error = (m: React.ReactNode, o?: { duration?: number }) => toast(m, { ...o, tone: 'error' });

export function Toaster({ position = 'bottom-center' }: { position?: 'bottom-center' | 'bottom-right' | 'top-center' }) {
  const [list, setList] = React.useState<ToastData[]>(toasts);
  React.useEffect(() => {
    listeners.add(setList);
    return () => void listeners.delete(setList);
  }, []);
  return (
    <div
      aria-live="polite"
      className={cn(
        'pointer-events-none fixed z-[60] flex flex-col gap-2 font-mo',
        position === 'bottom-center' && 'bottom-6 left-1/2 -translate-x-1/2 items-center',
        position === 'bottom-right' && 'right-6 bottom-6 items-end',
        position === 'top-center' && 'top-6 left-1/2 -translate-x-1/2 items-center',
      )}
    >
      {list.map((t) => (
        <ToastView key={t.id} {...t} />
      ))}
    </div>
  );
}

export function ToastView({ message, tone = 'default', action, className }: Omit<ToastData, 'id'> & { className?: string }) {
  return (
    <div
      role="status"
      className={cn(
        'mo-glass-strong pointer-events-auto flex h-14 items-center gap-3 rounded-full py-2 pr-2 pl-2 text-[14px] font-medium text-mo-fg animate-[mo-toast-in_0.4s_var(--mo-ease)]',
        !action && 'pr-5',
        className,
      )}
    >
      <span
        className={cn(
          'grid size-9 place-items-center rounded-full',
          tone === 'error' ? 'bg-mo-danger text-white' : tone === 'success' ? 'bg-mo-success text-white' : 'bg-mo-primary text-mo-on-primary',
        )}
      >
        {tone === 'error' ? (
          <AddCircleIcon size={18} className="rotate-45" trigger="mount" animation="shake" />
        ) : (
          <CheckCircleIcon size={18} trigger="mount" animation="draw" />
        )}
      </span>
      <span>{message}</span>
      {action && (
        <button onClick={action.onClick} className="mo-focus ml-1 h-10 rounded-full bg-white px-4 text-[13.5px] font-semibold shadow-mo-sm">
          {action.label}
        </button>
      )}
    </div>
  );
}
