import { cn } from '@/utils/cn';

interface ProgressProps {
  value: number;
  label: string;
  className?: string;
  indicatorClassName?: string;
  showValue?: boolean;
}

export function Progress({
  value,
  label,
  className,
  indicatorClassName,
  showValue = false,
}: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn(
            'h-full rounded-full bg-primary transition-[width] duration-500',
            indicatorClassName,
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showValue && (
        <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
          {clamped}%
        </span>
      )}
    </div>
  );
}
