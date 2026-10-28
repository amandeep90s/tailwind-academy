import { Search } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import { EmptyState, ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { Input, Label, Select } from '@/components/ui/input';
import { StaticPreview } from '@/components/ui/static-preview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useComponentExamples } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { ComponentCategory, ComponentExample } from '@/types';
import { cn } from '@/utils/cn';
import { renderTemplate } from '@/utils/template';

const CATEGORIES: ('All' | ComponentCategory)[] = [
  'All',
  'Buttons',
  'Cards',
  'Forms',
  'Tables',
  'Modals',
  'Alerts',
  'Navigation',
  'Dashboards',
];

function ComponentShowcase({ example }: { example: ComponentExample }) {
  const baseId = useId();
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(example.options.map((o) => [o.id, o.defaultValue])),
  );
  const html = renderTemplate(
    example.template,
    Object.fromEntries(example.options.map((o) => [o.id, o.values[selected[o.id]] ?? ''])),
  );

  return (
    <article className="space-y-4 rounded-xl border bg-card p-5 shadow-sm">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-semibold">{example.name}</h2>
          <p className="text-sm text-muted-foreground">{example.description}</p>
        </div>
        <Badge variant="secondary">{example.category}</Badge>
      </header>

      {example.options.length > 0 && (
        <fieldset className="grid gap-3 sm:grid-cols-3">
          <legend className="sr-only">Customize {example.name}</legend>
          {example.options.map((option) => {
            const id = `${baseId}-${option.id}`;
            return (
              <div key={option.id} className="space-y-1.5">
                <Label htmlFor={id}>{option.label}</Label>
                <Select
                  id={id}
                  value={selected[option.id]}
                  onChange={(e) => setSelected((s) => ({ ...s, [option.id]: e.target.value }))}
                >
                  {Object.keys(option.values).map((label) => (
                    <option key={label}>{label}</option>
                  ))}
                </Select>
              </div>
            );
          })}
        </fieldset>
      )}

      <Tabs defaultValue="preview">
        <TabsList aria-label={`${example.name} view`}>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <StaticPreview html={html} label={`${example.name} preview`} />
        </TabsContent>
        <TabsContent value="code">
          <CodeBlock code={html} />
        </TabsContent>
      </Tabs>
    </article>
  );
}

export default function ComponentLibraryPage() {
  useDocumentTitle('Component library');
  const { data, isPending, isError, refetch } = useComponentExamples();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? []).filter(
      (c) =>
        (category === 'All' || c.category === category) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)),
    );
  }, [data, query, category]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reference"
        title="Component library"
        description="Production-ready Tailwind components. Customize, preview and copy the source."
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search components"
            aria-label="Search components"
            className="pl-9"
          />
        </div>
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

      {isError ? (
        <ErrorState message="Could not load components." onRetry={() => refetch()} />
      ) : isPending ? (
        <Skeleton className="h-96" />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No components match"
          description="Try another search or category."
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {filtered.map((example) => (
            <ComponentShowcase key={example.id} example={example} />
          ))}
        </div>
      )}
    </div>
  );
}
