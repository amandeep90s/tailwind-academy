import { AlertTriangle, Info, Lightbulb } from 'lucide-react';
import { CodeBlock } from '@/components/ui/code-block';
import type { ContentBlock } from '@/types';
import { cn } from '@/utils/cn';

const CALLOUT = {
  info: { icon: Info, className: 'border-sky-500/40 bg-sky-500/5', label: 'Note' },
  tip: { icon: Lightbulb, className: 'border-emerald-500/40 bg-emerald-500/5', label: 'Tip' },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-500/40 bg-amber-500/5',
    label: 'Warning',
  },
} as const;

/** Renders structured lesson content. Content is plain text, so it is never injected as HTML. */
export function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-4 leading-relaxed">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={index} className="pt-2 text-xl font-semibold tracking-tight">
                {block.text}
              </h2>
            );
          case 'paragraph':
            return (
              <p key={index} className="text-foreground/90">
                {block.text}
              </p>
            );
          case 'list':
            return (
              <ul key={index} className="list-disc space-y-1 pl-6 marker:text-primary">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case 'code':
            return <CodeBlock key={index} code={block.code} language={block.language} />;
          case 'callout': {
            const { icon: Icon, className, label } = CALLOUT[block.tone];
            return (
              <aside
                key={index}
                aria-label={label}
                className={cn('flex gap-3 rounded-lg border-l-4 p-4', className)}
              >
                <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <p className="text-sm">{block.text}</p>
              </aside>
            );
          }
        }
      })}
    </div>
  );
}
