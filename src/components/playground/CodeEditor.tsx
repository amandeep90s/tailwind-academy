import { lazy, Suspense, useEffect, useState } from 'react';
import { useResolvedTheme } from '@/hooks/useTheme';
import { usePreferencesStore } from '@/store/preferencesStore';
import { cn } from '@/utils/cn';

const MonacoEditor = lazy(() => import('@monaco-editor/react'));

/** If Monaco's CDN assets fail to load (offline, CSP), fall back to an accessible textarea. */
const MONACO_TIMEOUT_MS = 8000;

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  language?: string;
  className?: string;
}

function FallbackEditor({ value, onChange, label, className }: CodeEditorProps) {
  const fontSize = usePreferencesStore((s) => s.editorFontSize);
  return (
    <textarea
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
      style={{ fontSize }}
      className={cn(
        'h-full min-h-80 w-full resize-none bg-slate-950 p-4 font-mono leading-relaxed text-slate-100 focus-visible:outline-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export function CodeEditor(props: CodeEditorProps) {
  const { value, onChange, label, language = 'html', className } = props;
  const theme = useResolvedTheme();
  const fontSize = usePreferencesStore((s) => s.editorFontSize);
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const id = setTimeout(() => setFailed(true), MONACO_TIMEOUT_MS);
    return () => clearTimeout(id);
  }, [mounted]);

  if (failed && !mounted) return <FallbackEditor {...props} />;

  return (
    <div className={cn('h-full min-h-80', className)} role="group" aria-label={label}>
      <Suspense fallback={<FallbackEditor {...props} />}>
        <MonacoEditor
          height="100%"
          language={language}
          value={value}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          onChange={(v) => onChange(v ?? '')}
          onMount={() => setMounted(true)}
          loading={<FallbackEditor {...props} />}
          options={{
            fontSize,
            minimap: { enabled: false },
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            tabSize: 2,
            automaticLayout: true,
            ariaLabel: label,
            accessibilitySupport: 'auto',
            padding: { top: 12 },
          }}
        />
      </Suspense>
    </div>
  );
}
