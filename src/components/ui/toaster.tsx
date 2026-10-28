import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, Trophy, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useToastStore, type Toast } from '@/store/toastStore';
import { cn } from '@/utils/cn';

const ICONS = { default: Info, success: CheckCircle2, achievement: Trophy, error: XCircle };
const TONES = {
  default: 'text-primary',
  success: 'text-success',
  achievement: 'text-warning',
  error: 'text-destructive',
};

function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useToastStore((s) => s.dismiss);
  const Icon = ICONS[toast.tone];

  useEffect(() => {
    const id = setTimeout(() => dismiss(toast.id), 5000);
    return () => clearTimeout(id);
  }, [dismiss, toast.id]);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40 }}
      className="pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-card p-4 shadow-lg"
    >
      <Icon className={cn('mt-0.5 size-5 shrink-0', TONES[toast.tone])} aria-hidden="true" />
      <div className="flex-1 text-sm">
        <p className="font-semibold">{toast.title}</p>
        {toast.description && <p className="mt-0.5 text-muted-foreground">{toast.description}</p>}
      </div>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        className="rounded p-0.5 text-muted-foreground hover:text-foreground"
        aria-label="Dismiss notification"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </motion.li>
  );
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  return (
    <ol
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} />
        ))}
      </AnimatePresence>
    </ol>
  );
}
