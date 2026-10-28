import type { UtilityCategory, UtilityClass } from '@/types';

/*
 * Every class name below is written as a complete literal string so Tailwind's
 * source scanner generates it — that is what lets previews render live.
 */

const boxes =
  '<div class="h-8 w-8 rounded bg-sky-500"></div><div class="h-12 w-8 rounded bg-indigo-500"></div><div class="h-6 w-8 rounded bg-violet-500"></div>';

const demo: Partial<Record<UtilityCategory, (cls: string) => string>> = {
  Flexbox: (cls) =>
    `<div class="flex ${cls} h-28 gap-2 rounded-lg bg-slate-100 p-2 dark:bg-slate-800">${boxes}</div>`,
  Grid: (cls) =>
    `<div class="grid ${cls} rounded-lg bg-slate-100 p-2 dark:bg-slate-800">${'<div class="rounded bg-indigo-500 p-2 text-center text-xs text-white">●</div>'.repeat(6)}</div>`,
  Spacing: (cls) =>
    `<div class="inline-block rounded bg-sky-200 dark:bg-sky-900"><div class="${cls} rounded bg-sky-600 text-sm text-white">Box</div></div>`,
  Sizing: (cls) =>
    `<div class="w-full rounded bg-slate-100 dark:bg-slate-800"><div class="${cls} h-10 rounded bg-emerald-500"></div></div>`,
  Typography: (cls) => `<p class="${cls}">The quick brown fox</p>`,
  Borders: (cls) => `<div class="${cls} h-16 w-32 bg-white dark:bg-slate-900"></div>`,
  Effects: (cls) =>
    `<div class="${cls} grid h-16 w-32 place-items-center rounded-lg bg-white text-sm text-slate-700 ring-1 ring-slate-200">Effect</div>`,
  Transitions: (cls) =>
    `<button class="${cls} rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:scale-110 hover:bg-sky-800">Hover me</button>`,
  Interactivity: (cls) =>
    `<button class="${cls} rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">Interact</button>`,
  Layout: (cls) =>
    `<div class="${cls} rounded bg-slate-100 p-2 text-sm dark:bg-slate-800"><span class="rounded bg-sky-500 px-2 text-white">A</span> <span class="rounded bg-indigo-500 px-2 text-white">B</span></div>`,
};

function u(
  className: string,
  category: UtilityCategory,
  css: string,
  description: string,
  example?: string,
): UtilityClass {
  return {
    className,
    category,
    css,
    description,
    example: example ?? demo[category]?.(className) ?? '',
  };
}

const swatch = (cls: string) =>
  `<div class="${cls} h-14 w-full rounded-lg ring-1 ring-black/5"></div>`;
const coloredText = (cls: string) => `<p class="${cls} text-lg font-semibold">Colorful text</p>`;

export const utilities: UtilityClass[] = [
  // Layout
  u('block', 'Layout', 'display: block;', 'Element takes the full width and starts on a new line.'),
  u(
    'inline-block',
    'Layout',
    'display: inline-block;',
    'Inline element that respects width, height and vertical padding.',
  ),
  u(
    'hidden',
    'Layout',
    'display: none;',
    'Removes the element from the layout and accessibility tree.',
    '<p class="text-sm text-slate-500">The element with <code>hidden</code> is not rendered.</p>',
  ),
  u(
    'relative',
    'Layout',
    'position: relative;',
    'Positions relative to normal flow; anchors absolute children.',
  ),
  u(
    'absolute',
    'Layout',
    'position: absolute;',
    'Positions relative to the nearest positioned ancestor.',
    '<div class="relative h-16 rounded bg-slate-100 dark:bg-slate-800"><span class="absolute top-2 right-2 rounded bg-rose-500 px-2 text-xs text-white">absolute</span></div>',
  ),
  u(
    'sticky',
    'Layout',
    'position: sticky;',
    'Sticks within its scroll container once a threshold is reached.',
  ),
  u('overflow-hidden', 'Layout', 'overflow: hidden;', 'Clips content that overflows the element.'),
  u(
    'container',
    'Layout',
    'width: 100%; max-width per breakpoint',
    'Sets max-width to match the current breakpoint.',
  ),

  // Flexbox
  u(
    'flex',
    'Flexbox',
    'display: flex;',
    'Creates a flex container that lays children out in a row.',
  ),
  u('flex-col', 'Flexbox', 'flex-direction: column;', 'Stacks flex items vertically.'),
  u('flex-row', 'Flexbox', 'flex-direction: row;', 'Lays out flex items horizontally.'),
  u('flex-wrap', 'Flexbox', 'flex-wrap: wrap;', 'Allows flex items to wrap onto multiple lines.'),
  u(
    'flex-1',
    'Flexbox',
    'flex: 1;',
    'Grow and shrink as needed, ignoring initial size.',
    '<div class="flex gap-2"><div class="flex-1 rounded bg-sky-500 p-2 text-xs text-white">flex-1</div><div class="w-16 rounded bg-slate-300 p-2 text-xs">fixed</div></div>',
  ),
  u(
    'justify-start',
    'Flexbox',
    'justify-content: flex-start;',
    'Packs items at the start of the main axis.',
  ),
  u('justify-center', 'Flexbox', 'justify-content: center;', 'Centers items along the main axis.'),
  u(
    'justify-end',
    'Flexbox',
    'justify-content: flex-end;',
    'Packs items at the end of the main axis.',
  ),
  u(
    'justify-between',
    'Flexbox',
    'justify-content: space-between;',
    'Equal space between items; first and last touch the edges.',
  ),
  u('justify-around', 'Flexbox', 'justify-content: space-around;', 'Equal space around each item.'),
  u(
    'justify-evenly',
    'Flexbox',
    'justify-content: space-evenly;',
    'Equal space between and around all items.',
  ),
  u(
    'items-start',
    'Flexbox',
    'align-items: flex-start;',
    'Aligns items to the start of the cross axis.',
  ),
  u('items-center', 'Flexbox', 'align-items: center;', 'Centers items along the cross axis.'),
  u('items-end', 'Flexbox', 'align-items: flex-end;', 'Aligns items to the end of the cross axis.'),
  u('items-stretch', 'Flexbox', 'align-items: stretch;', 'Stretches items to fill the cross axis.'),
  u(
    'gap-4',
    'Flexbox',
    'gap: calc(var(--spacing) * 4);',
    'Adds 1rem gutters between flex or grid children.',
  ),

  // Grid
  u(
    'grid',
    'Grid',
    'display: grid;',
    'Creates a grid container.',
    '<div class="grid grid-cols-3 gap-2">' +
      '<div class="rounded bg-indigo-500 p-2"></div>'.repeat(3) +
      '</div>',
  ),
  u(
    'grid-cols-2',
    'Grid',
    'grid-template-columns: repeat(2, minmax(0, 1fr));',
    'Two equal-width columns.',
    undefined,
  ),
  u(
    'grid-cols-3',
    'Grid',
    'grid-template-columns: repeat(3, minmax(0, 1fr));',
    'Three equal-width columns.',
  ),
  u(
    'grid-cols-4',
    'Grid',
    'grid-template-columns: repeat(4, minmax(0, 1fr));',
    'Four equal-width columns.',
  ),
  u(
    'col-span-2',
    'Grid',
    'grid-column: span 2 / span 2;',
    'Item spans two columns.',
    '<div class="grid grid-cols-3 gap-2"><div class="col-span-2 rounded bg-indigo-500 p-2 text-xs text-white">col-span-2</div><div class="rounded bg-slate-300 p-2"></div></div>',
  ),
  u('gap-2', 'Grid', 'gap: calc(var(--spacing) * 2);', 'Adds 0.5rem gutters between grid tracks.'),
  u(
    'place-items-center',
    'Grid',
    'place-items: center;',
    'Centers grid items on both axes.',
    '<div class="grid h-20 place-items-center rounded bg-slate-100 dark:bg-slate-800"><span class="rounded bg-sky-500 px-2 text-white">centered</span></div>',
  ),

  // Spacing
  u('p-2', 'Spacing', 'padding: calc(var(--spacing) * 2);', 'Adds 0.5rem padding on all sides.'),
  u('p-4', 'Spacing', 'padding: calc(var(--spacing) * 4);', 'Adds 1rem padding on all sides.'),
  u('p-8', 'Spacing', 'padding: calc(var(--spacing) * 8);', 'Adds 2rem padding on all sides.'),
  u('px-4', 'Spacing', 'padding-inline: calc(var(--spacing) * 4);', 'Horizontal padding of 1rem.'),
  u('py-2', 'Spacing', 'padding-block: calc(var(--spacing) * 2);', 'Vertical padding of 0.5rem.'),
  u('m-4', 'Spacing', 'margin: calc(var(--spacing) * 4);', 'Adds 1rem margin on all sides.'),
  u(
    'mx-auto',
    'Spacing',
    'margin-inline: auto;',
    'Centers a block element horizontally.',
    '<div class="rounded bg-slate-100 p-2 dark:bg-slate-800"><div class="mx-auto w-24 rounded bg-sky-500 p-2 text-center text-xs text-white">mx-auto</div></div>',
  ),
  u(
    'space-y-4',
    'Spacing',
    '> * + * { margin-top: 1rem }',
    'Vertical spacing between children.',
    '<div class="space-y-4"><div class="h-4 rounded bg-sky-500"></div><div class="h-4 rounded bg-sky-500"></div></div>',
  ),

  // Sizing
  u('w-full', 'Sizing', 'width: 100%;', 'Full width of the parent.'),
  u('w-1/2', 'Sizing', 'width: 50%;', 'Half the width of the parent.'),
  u('w-1/3', 'Sizing', 'width: 33.333%;', 'One third the width of the parent.'),
  u(
    'max-w-md',
    'Sizing',
    'max-width: var(--container-md);',
    'Limits width to 28rem.',
    '<div class="max-w-md rounded bg-emerald-500 p-2 text-xs text-white">max-w-md</div>',
  ),
  u(
    'h-screen',
    'Sizing',
    'height: 100vh;',
    'Full viewport height.',
    '<p class="text-sm text-slate-500">Sets height to the viewport height.</p>',
  ),
  u(
    'size-12',
    'Sizing',
    'width & height: calc(var(--spacing) * 12);',
    'Sets width and height to 3rem.',
    '<div class="size-12 rounded-full bg-emerald-500"></div>',
  ),

  // Typography
  u('text-sm', 'Typography', 'font-size: 0.875rem;', 'Small text.'),
  u('text-base', 'Typography', 'font-size: 1rem;', 'Base text size.'),
  u('text-xl', 'Typography', 'font-size: 1.25rem;', 'Extra-large text.'),
  u('text-3xl', 'Typography', 'font-size: 1.875rem;', 'Display-sized text.'),
  u('font-semibold', 'Typography', 'font-weight: 600;', 'Semi-bold font weight.'),
  u('font-bold', 'Typography', 'font-weight: 700;', 'Bold font weight.'),
  u(
    'leading-relaxed',
    'Typography',
    'line-height: 1.625;',
    'Relaxed line height for readability.',
    '<p class="leading-relaxed text-sm">Comfortable line height makes paragraphs easier to read on every screen size.</p>',
  ),
  u('tracking-wide', 'Typography', 'letter-spacing: 0.025em;', 'Wider letter spacing.'),
  u('text-center', 'Typography', 'text-align: center;', 'Centers text.'),
  u('uppercase', 'Typography', 'text-transform: uppercase;', 'Transforms text to uppercase.'),
  u(
    'truncate',
    'Typography',
    'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;',
    'Truncates overflowing text with an ellipsis.',
    '<p class="w-40 truncate">This sentence is far too long to fit.</p>',
  ),
  u('text-balance', 'Typography', 'text-wrap: balance;', 'Balances line lengths for headings.'),

  // Colors
  u(
    'bg-sky-500',
    'Colors',
    'background-color: var(--color-sky-500);',
    'Sky blue background.',
    swatch('bg-sky-500'),
  ),
  u(
    'bg-emerald-500',
    'Colors',
    'background-color: var(--color-emerald-500);',
    'Emerald background.',
    swatch('bg-emerald-500'),
  ),
  u(
    'bg-rose-500',
    'Colors',
    'background-color: var(--color-rose-500);',
    'Rose background.',
    swatch('bg-rose-500'),
  ),
  u(
    'bg-slate-900',
    'Colors',
    'background-color: var(--color-slate-900);',
    'Near-black slate background.',
    swatch('bg-slate-900'),
  ),
  u(
    'bg-sky-500/20',
    'Colors',
    'background-color: color-mix(in oklab, var(--color-sky-500) 20%, transparent);',
    'Sky background at 20% opacity.',
    swatch('bg-sky-500/20'),
  ),
  u(
    'text-sky-700',
    'Colors',
    'color: var(--color-sky-700);',
    'Accessible sky text on light backgrounds.',
    coloredText('text-sky-700'),
  ),
  u(
    'text-rose-600',
    'Colors',
    'color: var(--color-rose-600);',
    'Rose text, great for errors.',
    coloredText('text-rose-600'),
  ),
  u(
    'text-slate-500',
    'Colors',
    'color: var(--color-slate-500);',
    'Muted secondary text.',
    coloredText('text-slate-500'),
  ),

  // Borders
  u(
    'rounded-lg',
    'Borders',
    'border-radius: var(--radius-lg);',
    'Large rounded corners.',
    '<div class="h-16 w-32 rounded-lg bg-sky-500"></div>',
  ),
  u(
    'rounded-full',
    'Borders',
    'border-radius: calc(infinity * 1px);',
    'Pill or circle shape.',
    '<div class="h-16 w-16 rounded-full bg-sky-500"></div>',
  ),
  u(
    'border',
    'Borders',
    'border-width: 1px;',
    'Adds a 1px border.',
    '<div class="h-16 w-32 rounded border border-slate-400"></div>',
  ),
  u(
    'border-2',
    'Borders',
    'border-width: 2px;',
    'Adds a 2px border.',
    '<div class="h-16 w-32 rounded border-2 border-sky-500"></div>',
  ),
  u(
    'ring-2',
    'Borders',
    'box-shadow: 0 0 0 2px …;',
    'Outline ring that does not affect layout.',
    '<div class="h-16 w-32 rounded-lg ring-2 ring-indigo-500"></div>',
  ),

  // Effects
  u('shadow-sm', 'Effects', 'box-shadow: var(--shadow-sm);', 'Subtle shadow.'),
  u('shadow-lg', 'Effects', 'box-shadow: var(--shadow-lg);', 'Large shadow for elevated surfaces.'),
  u('shadow-2xl', 'Effects', 'box-shadow: var(--shadow-2xl);', 'Dramatic shadow.'),
  u('opacity-50', 'Effects', 'opacity: 0.5;', 'Half transparent.'),
  u('blur-sm', 'Effects', 'filter: blur(var(--blur-sm));', 'Blurs the element.'),
  u(
    'backdrop-blur-md',
    'Effects',
    'backdrop-filter: blur(var(--blur-md));',
    'Blurs content behind the element (glassmorphism).',
    '<div class="rounded-lg bg-linear-to-r from-fuchsia-500 to-sky-500 p-4"><div class="rounded bg-white/20 p-3 text-sm text-white backdrop-blur-md">Glass</div></div>',
  ),

  // Transitions
  u(
    'transition',
    'Transitions',
    'transition-property: color, background-color, …, transform;',
    'Animates common properties.',
  ),
  u(
    'duration-300',
    'Transitions',
    'transition-duration: 300ms;',
    'Sets transition duration to 300ms.',
    '<button class="transition duration-300 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:scale-110">Hover me</button>',
  ),
  u(
    'animate-spin',
    'Transitions',
    'animation: spin 1s linear infinite;',
    'Spinning animation for loaders.',
    '<div class="h-8 w-8 animate-spin rounded-full border-4 border-sky-500 border-t-transparent motion-reduce:animate-none"></div>',
  ),
  u(
    'animate-pulse',
    'Transitions',
    'animation: pulse 2s infinite;',
    'Pulsing animation for skeletons.',
    '<div class="h-4 w-40 animate-pulse rounded bg-slate-300 motion-reduce:animate-none"></div>',
  ),

  // Interactivity
  u(
    'cursor-pointer',
    'Interactivity',
    'cursor: pointer;',
    'Pointer cursor for clickable elements.',
  ),
  u(
    'cursor-not-allowed',
    'Interactivity',
    'cursor: not-allowed;',
    'Signals the element is disabled.',
  ),
  u('select-none', 'Interactivity', 'user-select: none;', 'Prevents text selection.'),
  u(
    'hover:bg-sky-700',
    'Interactivity',
    '&:hover { background-color: var(--color-sky-700) }',
    'Darker background on hover.',
    '<button class="rounded-lg bg-sky-600 px-4 py-2 text-sm text-white hover:bg-sky-700">Hover me</button>',
  ),
  u(
    'focus-visible:ring-2',
    'Interactivity',
    '&:focus-visible { box-shadow: 0 0 0 2px … }',
    'Keyboard-only focus ring.',
    '<button class="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none">Tab to me</button>',
  ),
];
