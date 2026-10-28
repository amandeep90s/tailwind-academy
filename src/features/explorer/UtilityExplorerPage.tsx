import { Search } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { CodeBlock, CopyButton } from '@/components/ui/code-block';
import { EmptyState, ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { Input } from '@/components/ui/input';
import { StaticPreview } from '@/components/ui/static-preview';
import { useUtilitySearch } from '@/hooks/useContent';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { UtilityCategory } from '@/types';
import { cn } from '@/utils/cn';

const CATEGORIES: ('All' | UtilityCategory)[] = [
  'All',
  'Layout',
  'Flexbox',
  'Grid',
  'Spacing',
  'Sizing',
  'Typography',
  'Colors',
  'Borders',
  'Effects',
  'Transitions',
  'Interactivity',
];

export default function UtilityExplorerPage() {
  useDocumentTitle('Utility explorer');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const debounced = useDebouncedValue(query, 150);
  const { data, isPending, isError, refetch } = useUtilitySearch(debounced, category);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reference"
        title="Utility explorer"
        description="Search Tailwind utilities to see what CSS they generate, with a live example."
      />

      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Try "justify", "shadow" or "grid-cols"'
            aria-label="Search utilities"
            className="pl-9"
          />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-full border px-3 py-1 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                category === c
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'hover:bg-muted',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {data ? `${data.length} ${data.length === 1 ? 'utility' : 'utilities'} found` : ''}
      </p>

      {isError ? (
        <ErrorState message="Search failed." onRetry={() => refetch()} />
      ) : isPending ? (
        <Skeleton className="h-64" />
      ) : data.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No utilities found"
          description="Try a different keyword or category."
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {data.map((utility) => (
            <li
              key={utility.className}
              className="space-y-3 rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-mono text-base font-semibold text-primary">
                    {utility.className}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{utility.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge variant="secondary">{utility.category}</Badge>
                  <CopyButton text={utility.className} label={`Copy ${utility.className}`} />
                </div>
              </div>
              <CodeBlock code={utility.css} language="css" />
              {utility.example && (
                <>
                  <StaticPreview html={utility.example} label={`${utility.className} preview`} />
                  <details className="text-sm">
                    <summary className="cursor-pointer font-medium text-muted-foreground hover:text-foreground">
                      Example HTML
                    </summary>
                    <CodeBlock code={utility.example} className="mt-2" />
                  </details>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
