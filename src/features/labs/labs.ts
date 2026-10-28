/**
 * Visual lab definitions. Every class is a full literal string so Tailwind's
 * compiler can detect it — never build class names dynamically.
 */

export interface LabControl {
  id: string;
  label: string;
  /** Option value is the literal Tailwind class (empty string = none). */
  options: string[];
  defaultValue: string;
  /** Which element in the preview the class applies to. */
  target: 'container' | 'item' | 'text';
}

export interface LabDefinition {
  id: string;
  title: string;
  description: string;
  controls: LabControl[];
  /** Base classes always applied to each target. */
  base: Record<LabControl['target'], string>;
  itemCount: number;
  itemLabel?: (index: number) => string;
}

const MARGINS = ['m-0', 'm-1', 'm-2', 'm-4', 'm-6', 'm-8', 'm-12'];
const PADDINGS = ['p-0', 'p-1', 'p-2', 'p-4', 'p-6', 'p-8', 'p-12'];

export const LABS: LabDefinition[] = [
  {
    id: 'spacing',
    title: 'Spacing',
    description:
      'Margin pushes the element away from its surroundings; padding adds space inside it.',
    controls: [
      {
        id: 'margin',
        label: 'Margin (item)',
        options: MARGINS,
        defaultValue: 'm-4',
        target: 'item',
      },
      {
        id: 'padding',
        label: 'Padding (item)',
        options: PADDINGS,
        defaultValue: 'p-6',
        target: 'item',
      },
      {
        id: 'mx',
        label: 'Horizontal margin',
        options: ['', 'mx-0', 'mx-4', 'mx-8', 'mx-auto'],
        defaultValue: '',
        target: 'item',
      },
      {
        id: 'py',
        label: 'Vertical padding',
        options: ['', 'py-0', 'py-2', 'py-6', 'py-10'],
        defaultValue: '',
        target: 'item',
      },
    ],
    base: {
      container:
        'rounded-lg border-2 border-dashed border-orange-300 bg-orange-100 dark:border-orange-500/50 dark:bg-orange-500/10',
      item: 'max-w-xs rounded-md bg-emerald-200 text-emerald-950 dark:bg-emerald-500/30 dark:text-emerald-50',
      text: 'block rounded bg-sky-500 px-2 py-1 text-center text-sm font-medium text-white',
    },
    itemCount: 1,
    itemLabel: () => 'Content',
  },
  {
    id: 'flexbox',
    title: 'Flexbox',
    description:
      'Control direction, distribution and alignment of items along the main and cross axes.',
    controls: [
      {
        id: 'direction',
        label: 'Direction',
        options: ['flex-row', 'flex-row-reverse', 'flex-col', 'flex-col-reverse'],
        defaultValue: 'flex-row',
        target: 'container',
      },
      {
        id: 'justify',
        label: 'Justify content',
        options: [
          'justify-start',
          'justify-center',
          'justify-end',
          'justify-between',
          'justify-around',
          'justify-evenly',
        ],
        defaultValue: 'justify-start',
        target: 'container',
      },
      {
        id: 'align',
        label: 'Align items',
        options: ['items-start', 'items-center', 'items-end', 'items-stretch', 'items-baseline'],
        defaultValue: 'items-stretch',
        target: 'container',
      },
      {
        id: 'gap',
        label: 'Gap',
        options: ['gap-0', 'gap-2', 'gap-4', 'gap-8'],
        defaultValue: 'gap-2',
        target: 'container',
      },
      {
        id: 'wrap',
        label: 'Wrap',
        options: ['flex-nowrap', 'flex-wrap'],
        defaultValue: 'flex-nowrap',
        target: 'container',
      },
    ],
    base: {
      container: 'flex h-64 rounded-lg border-2 border-dashed border-border bg-muted/40 p-3',
      item: 'grid min-w-14 place-items-center rounded-md bg-indigo-500 px-4 py-3 font-semibold text-white odd:py-6',
      text: '',
    },
    itemCount: 4,
  },
  {
    id: 'grid',
    title: 'Grid',
    description: 'Build two-dimensional layouts by defining columns, rows and gaps.',
    controls: [
      {
        id: 'cols',
        label: 'Columns',
        options: ['grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-6'],
        defaultValue: 'grid-cols-3',
        target: 'container',
      },
      {
        id: 'rows',
        label: 'Rows',
        options: ['grid-rows-none', 'grid-rows-2', 'grid-rows-3', 'grid-rows-4'],
        defaultValue: 'grid-rows-none',
        target: 'container',
      },
      {
        id: 'gap',
        label: 'Gap',
        options: ['gap-0', 'gap-1', 'gap-2', 'gap-4', 'gap-6', 'gap-8'],
        defaultValue: 'gap-4',
        target: 'container',
      },
      {
        id: 'flow',
        label: 'Auto flow',
        options: ['grid-flow-row', 'grid-flow-col', 'grid-flow-dense'],
        defaultValue: 'grid-flow-row',
        target: 'container',
      },
    ],
    base: {
      container: 'grid min-h-64 rounded-lg border-2 border-dashed border-border bg-muted/40 p-3',
      item: 'grid place-items-center rounded-md bg-fuchsia-500 p-4 font-semibold text-white',
      text: '',
    },
    itemCount: 9,
  },
  {
    id: 'typography',
    title: 'Typography',
    description: 'Tune size, weight, line-height, tracking and alignment.',
    controls: [
      {
        id: 'size',
        label: 'Font size',
        options: ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-4xl'],
        defaultValue: 'text-lg',
        target: 'text',
      },
      {
        id: 'weight',
        label: 'Font weight',
        options: [
          'font-light',
          'font-normal',
          'font-medium',
          'font-semibold',
          'font-bold',
          'font-black',
        ],
        defaultValue: 'font-normal',
        target: 'text',
      },
      {
        id: 'leading',
        label: 'Leading',
        options: [
          'leading-none',
          'leading-tight',
          'leading-normal',
          'leading-relaxed',
          'leading-loose',
        ],
        defaultValue: 'leading-normal',
        target: 'text',
      },
      {
        id: 'tracking',
        label: 'Tracking',
        options: [
          'tracking-tighter',
          'tracking-tight',
          'tracking-normal',
          'tracking-wide',
          'tracking-widest',
        ],
        defaultValue: 'tracking-normal',
        target: 'text',
      },
      {
        id: 'align',
        label: 'Alignment',
        options: ['text-left', 'text-center', 'text-right', 'text-justify'],
        defaultValue: 'text-left',
        target: 'text',
      },
      {
        id: 'family',
        label: 'Font family',
        options: ['font-sans', 'font-serif', 'font-mono'],
        defaultValue: 'font-sans',
        target: 'text',
      },
    ],
    base: { container: 'rounded-lg border bg-card p-6', item: '', text: 'block text-foreground' },
    itemCount: 0,
  },
  {
    id: 'colors',
    title: 'Colors',
    description: 'Combine background, text and border colors. Check contrast as you go!',
    controls: [
      {
        id: 'bg',
        label: 'Background',
        options: [
          'bg-white',
          'bg-slate-900',
          'bg-sky-500',
          'bg-indigo-600',
          'bg-emerald-500',
          'bg-amber-300',
          'bg-rose-500',
          'bg-violet-100',
        ],
        defaultValue: 'bg-indigo-600',
        target: 'item',
      },
      {
        id: 'text',
        label: 'Text color',
        options: [
          'text-white',
          'text-slate-900',
          'text-sky-700',
          'text-indigo-900',
          'text-emerald-950',
          'text-amber-950',
          'text-rose-50',
          'text-violet-800',
        ],
        defaultValue: 'text-white',
        target: 'item',
      },
      {
        id: 'border',
        label: 'Border color',
        options: [
          'border-transparent',
          'border-slate-300',
          'border-sky-300',
          'border-indigo-300',
          'border-emerald-700',
          'border-amber-500',
          'border-rose-300',
        ],
        defaultValue: 'border-transparent',
        target: 'item',
      },
      {
        id: 'opacity',
        label: 'Background opacity',
        options: ['opacity-100', 'opacity-75', 'opacity-50', 'opacity-25'],
        defaultValue: 'opacity-100',
        target: 'item',
      },
    ],
    base: {
      container: 'grid place-items-center rounded-lg bg-muted/40 p-10',
      item: 'w-full max-w-sm rounded-xl border-4 p-6 text-center shadow',
      text: '',
    },
    itemCount: 1,
    itemLabel: () => 'The quick brown fox jumps over the lazy dog.',
  },
  {
    id: 'effects',
    title: 'Effects',
    description: 'Layer shadows, blur, opacity and rounded corners to add depth.',
    controls: [
      {
        id: 'shadow',
        label: 'Shadow',
        options: [
          'shadow-none',
          'shadow-sm',
          'shadow',
          'shadow-md',
          'shadow-lg',
          'shadow-xl',
          'shadow-2xl',
        ],
        defaultValue: 'shadow-lg',
        target: 'item',
      },
      {
        id: 'blur',
        label: 'Blur',
        options: ['blur-none', 'blur-xs', 'blur-sm', 'blur-md', 'blur-lg'],
        defaultValue: 'blur-none',
        target: 'item',
      },
      {
        id: 'opacity',
        label: 'Opacity',
        options: ['opacity-100', 'opacity-75', 'opacity-50', 'opacity-25'],
        defaultValue: 'opacity-100',
        target: 'item',
      },
      {
        id: 'rounded',
        label: 'Rounded',
        options: ['rounded-none', 'rounded-md', 'rounded-xl', 'rounded-3xl', 'rounded-full'],
        defaultValue: 'rounded-xl',
        target: 'item',
      },
      {
        id: 'ring',
        label: 'Ring',
        options: [
          'ring-0',
          'ring-2 ring-sky-400',
          'ring-4 ring-indigo-400',
          'ring-8 ring-fuchsia-300',
        ],
        defaultValue: 'ring-0',
        target: 'item',
      },
    ],
    base: {
      container:
        'grid place-items-center rounded-lg bg-linear-to-br from-sky-100 to-indigo-100 p-12 dark:from-sky-950 dark:to-indigo-950',
      item: 'grid size-40 place-items-center bg-white font-semibold text-slate-800',
      text: '',
    },
    itemCount: 1,
    itemLabel: () => 'Effects',
  },
];

export function getLabClasses(
  lab: LabDefinition,
  values: Record<string, string>,
  target: LabControl['target'],
) {
  const selected = lab.controls.filter((c) => c.target === target).map((c) => values[c.id]);
  return [lab.base[target], ...selected].filter(Boolean).join(' ');
}

export function getLabSelection(lab: LabDefinition, values: Record<string, string>) {
  return lab.controls
    .map((c) => values[c.id])
    .filter(Boolean)
    .join(' ');
}
