import { RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/code-block';
import { PageHeader } from '@/components/ui/feedback';
import { Label, Select } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getLabClasses, getLabSelection, LABS, type LabDefinition } from './labs';

const defaultsFor = (lab: LabDefinition) =>
  Object.fromEntries(lab.controls.map((c) => [c.id, c.defaultValue]));

function Lab({ lab }: { lab: LabDefinition }) {
  const baseId = useId();
  const [values, setValues] = useState<Record<string, string>>(() => defaultsFor(lab));
  const container = getLabClasses(lab, values, 'container');
  const item = getLabClasses(lab, values, 'item');
  const text = getLabClasses(lab, values, 'text');
  const selection = getLabSelection(lab, values);

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <fieldset className="space-y-4 rounded-xl border bg-card p-5">
        <legend className="sr-only">{lab.title} controls</legend>
        {lab.controls.map((control) => {
          const id = `${baseId}-${control.id}`;
          return (
            <div key={control.id} className="space-y-1.5">
              <Label htmlFor={id}>{control.label}</Label>
              <Select
                id={id}
                value={values[control.id]}
                onChange={(e) => setValues((v) => ({ ...v, [control.id]: e.target.value }))}
              >
                {control.options.map((option) => (
                  <option key={option} value={option}>
                    {option || '(none)'}
                  </option>
                ))}
              </Select>
            </div>
          );
        })}
        <Button variant="outline" className="w-full" onClick={() => setValues(defaultsFor(lab))}>
          <RotateCcw aria-hidden="true" /> Reset
        </Button>
      </fieldset>

      <div className="min-w-0 space-y-4">
        <p className="text-sm text-muted-foreground">{lab.description}</p>
        <div role="group" aria-label={`${lab.title} preview`} className="overflow-hidden">
          {lab.id === 'typography' ? (
            <div className={container}>
              <p className={text}>
                Tailwind CSS is a utility-first framework packed with classes that can be composed
                to build any design, directly in your markup.
              </p>
            </div>
          ) : lab.id === 'spacing' ? (
            <div className={container}>
              <div className={item}>
                <span className={text}>Content</span>
              </div>
            </div>
          ) : (
            <div className={container}>
              {Array.from({ length: lab.itemCount }, (_, i) => (
                <div key={i} className={item}>
                  {lab.itemLabel ? lab.itemLabel(i) : i + 1}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-950 px-4 py-3 text-slate-100">
          <code
            className="overflow-x-auto font-mono text-sm whitespace-nowrap"
            aria-label="Generated classes"
          >
            {selection}
          </code>
          <CopyButton
            text={selection}
            label="Copy classes"
            className="shrink-0 border-white/15 bg-transparent text-slate-100 hover:bg-white/10"
          />
        </div>
      </div>
    </div>
  );
}

export default function LabsPage() {
  useDocumentTitle('Visual labs');
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visual labs"
        title="Experiment visually"
        description="Change utilities with the controls and watch the preview update instantly."
      />
      <Tabs defaultValue={LABS[0].id}>
        <TabsList aria-label="Labs" className="w-full overflow-x-auto sm:w-auto">
          {LABS.map((lab) => (
            <TabsTrigger key={lab.id} value={lab.id}>
              {lab.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {LABS.map((lab) => (
          <TabsContent key={lab.id} value={lab.id}>
            <Lab lab={lab} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
