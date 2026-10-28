import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useResolvedTheme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';
import { buildPreviewDocument } from '@/utils/previewDocument';

interface LivePreviewProps {
  html: string;
  title?: string;
  className?: string;
  /** Debounce in ms so typing does not reload the iframe on every keystroke. */
  debounceMs?: number;
}

/**
 * Renders untrusted learner HTML inside a sandboxed iframe.
 * `allow-scripts` only (no `allow-same-origin`) gives the frame an opaque origin, so learner
 * code cannot touch the app's DOM, cookies or localStorage.
 */
export function LivePreview({
  html,
  title = 'Live preview',
  className,
  debounceMs = 200,
}: LivePreviewProps) {
  const theme = useResolvedTheme();
  const debounced = useDebouncedValue(html, debounceMs);

  return (
    <iframe
      title={title}
      sandbox="allow-scripts"
      srcDoc={buildPreviewDocument(debounced, theme)}
      className={cn('h-full min-h-80 w-full border-0 bg-white', className)}
    />
  );
}
