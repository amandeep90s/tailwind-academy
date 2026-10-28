import { cn } from '@/utils/cn';

interface StaticPreviewProps {
  /** Trusted, first-party HTML from the curriculum data. Never pass user input here. */
  html: string;
  className?: string;
  label?: string;
}

/**
 * Renders curated HTML snippets inline so they use the app's compiled Tailwind CSS.
 * User-authored code must go through the sandboxed <LivePreview> iframe instead.
 */
export function StaticPreview({ html, className, label = 'Preview' }: StaticPreviewProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'flex min-h-32 items-center justify-center overflow-auto rounded-lg border bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-6',
        className,
      )}
    >
      <div className="w-full" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
