import { useId, useState } from 'react';
import { CodeBlock } from '@/components/ui/code-block';
import { Label, Select } from '@/components/ui/input';
import { StaticPreview } from '@/components/ui/static-preview';
import type { InteractivePreview as InteractivePreviewModel } from '@/types';
import { renderTemplate } from '@/utils/template';

/** Lets learners swap utility classes on a template and see the result instantly. */
export function InteractivePreview({ preview }: { preview: InteractivePreviewModel }) {
  const baseId = useId();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(preview.controls.map((c) => [c.id, c.defaultValue])),
  );
  const html = renderTemplate(preview.template, values);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{preview.instructions}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {preview.controls.map((control) => {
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
      </div>
      <StaticPreview html={html} label="Interactive preview" />
      <CodeBlock code={html} />
    </div>
  );
}
