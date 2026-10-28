import { useId, type ReactElement, cloneElement } from 'react';
import { cn } from '@/utils/cn';
import { Label } from './input';

interface FormFieldProps {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  /** A single input-like element; id and ARIA attributes are injected automatically. */
  children: ReactElement<Record<string, unknown>>;
}

/** Accessible field wrapper: wires label, hint and error message to the control. */
export function FormField({ label, error, hint, className, children }: FormFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('space-y-1.5', className)}>
      <Label htmlFor={id}>{label}</Label>
      {cloneElement(children, {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
      })}
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
