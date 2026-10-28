import { Check, Copy } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { cn } from '@/utils/cn';
import { Button } from './button';

export function CopyButton({
  text,
  label = 'Copy code',
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button
      variant="outline"
      size="sm"
      className={className}
      onClick={() => void copy(text)}
      aria-label={copied ? 'Copied to clipboard' : label}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </Button>
  );
}

export function CodeBlock({
  code,
  language = 'html',
  className,
}: {
  code: string;
  language?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-lg border bg-slate-950 text-slate-100',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="font-mono text-xs text-slate-400 uppercase">{language}</span>
        <CopyButton
          text={code}
          className="h-7 border-white/15 bg-transparent text-slate-200 hover:bg-white/10"
        />
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed" tabIndex={0}>
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
