import type { Lesson } from '@/types';
import { quiz } from './helpers.ts';

export const beginnerLessons: Lesson[] = [
  {
    id: 'what-is-tailwind',
    pathId: 'beginner',
    order: 1,
    title: 'What is Tailwind CSS?',
    description: 'Understand the utility-first philosophy and why teams adopt it.',
    durationMinutes: 8,
    tags: ['fundamentals', 'philosophy'],
    theory: [
      {
        type: 'paragraph',
        text: 'Tailwind CSS is a utility-first CSS framework. Instead of writing custom CSS for every component, you compose designs directly in your markup using small, single-purpose classes like flex, pt-4 and text-center.',
      },
      { type: 'heading', text: 'Why utility-first?' },
      {
        type: 'list',
        items: [
          'No more inventing class names — styles live next to the markup they affect.',
          'Your CSS stops growing: utilities are reused everywhere, so bundle size plateaus.',
          'Changes are safe: editing a class only affects that element, never something across the app.',
          'Design constraints are built in — spacing, colors and type scales come from a shared theme.',
        ],
      },
      {
        type: 'code',
        language: 'html',
        code: '<button class="rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-700">\n  Save changes\n</button>',
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Utility classes are not inline styles: they support hover, focus, responsive breakpoints, dark mode and design tokens.',
      },
    ],
    examples: [
      {
        title: 'A styled card in pure utilities',
        description: 'Padding, radius, shadow and typography composed with utilities.',
        code: '<div class="max-w-sm rounded-xl bg-white p-6 shadow-lg ring-1 ring-slate-200">\n  <h3 class="text-lg font-semibold text-slate-900">Utility-first</h3>\n  <p class="mt-2 text-slate-600">Build any design without leaving your HTML.</p>\n</div>',
      },
    ],
    preview: {
      instructions: 'Swap utilities on the button and watch the design change instantly.',
      template:
        '<button class="{{color}} {{radius}} {{size}} font-semibold text-white shadow-sm transition">Get started</button>',
      controls: [
        {
          id: 'color',
          label: 'Background',
          options: ['bg-sky-600', 'bg-indigo-600', 'bg-emerald-600', 'bg-rose-600'],
          defaultValue: 'bg-sky-600',
        },
        {
          id: 'radius',
          label: 'Radius',
          options: ['rounded-none', 'rounded-md', 'rounded-xl', 'rounded-full'],
          defaultValue: 'rounded-md',
        },
        {
          id: 'size',
          label: 'Size',
          options: ['px-3 py-1.5 text-sm', 'px-4 py-2 text-base', 'px-6 py-3 text-lg'],
          defaultValue: 'px-4 py-2 text-base',
        },
      ],
    },
    quiz: quiz('what-is-tailwind', 'Utility-first basics', [
      [
        'What does “utility-first” mean?',
        [
          'Writing one class per component',
          'Composing designs from small single-purpose classes',
          'Using JavaScript to style elements',
          'Importing pre-built themes',
        ],
        1,
        'Utility-first means building designs by combining small, single-purpose classes directly in markup.',
      ],
      [
        'Which is a key benefit of Tailwind over hand-written CSS?',
        [
          'Larger CSS bundles',
          'Global side effects',
          'CSS size plateaus as utilities are reused',
          'No responsive support',
        ],
        2,
        'Utilities are shared, so the generated CSS stops growing as your app grows.',
      ],
      [
        'How do Tailwind utilities differ from inline styles?',
        [
          'They cannot be changed',
          'They support states, breakpoints and design tokens',
          'They are slower',
          'There is no difference',
        ],
        1,
        'Utilities support variants like hover:, md: and dark:, which inline styles cannot.',
      ],
    ]),
    summary: [
      'Tailwind is a utility-first framework — style by composing classes.',
      'Utilities keep styles local, predictable and constrained by a theme.',
      'Variants (hover:, md:, dark:) make utilities far more powerful than inline styles.',
    ],
  },
  {
    id: 'installation',
    pathId: 'beginner',
    order: 2,
    title: 'Installation & Setup',
    description: 'Install Tailwind CSS v4 with Vite and understand the CSS-first configuration.',
    durationMinutes: 10,
    tags: ['setup', 'vite', 'tooling'],
    theory: [
      {
        type: 'paragraph',
        text: 'Tailwind CSS v4 ships a first-party Vite plugin and a CSS-first configuration model. There is no tailwind.config.js required — you configure everything from your stylesheet.',
      },
      { type: 'heading', text: '1. Install the packages' },
      { type: 'code', language: 'bash', code: 'npm install tailwindcss @tailwindcss/vite' },
      { type: 'heading', text: '2. Register the Vite plugin' },
      {
        type: 'code',
        language: 'js',
        code: "import { defineConfig } from 'vite';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({\n  plugins: [tailwindcss()],\n});",
      },
      { type: 'heading', text: '3. Import Tailwind in your CSS' },
      { type: 'code', language: 'css', code: '@import "tailwindcss";' },
      {
        type: 'callout',
        tone: 'info',
        text: 'Tailwind automatically scans your project for class names. Files listed in .gitignore are skipped.',
      },
    ],
    examples: [
      {
        title: 'Your first utility',
        description: 'After setup, utilities work immediately in any template.',
        code: '<h1 class="text-3xl font-bold text-sky-600 underline">Hello Tailwind!</h1>',
      },
    ],
    preview: {
      instructions: 'Confirm your setup by styling the heading.',
      template: '<h1 class="{{size}} {{weight}} text-sky-600">Hello Tailwind!</h1>',
      controls: [
        {
          id: 'size',
          label: 'Font size',
          options: ['text-xl', 'text-2xl', 'text-3xl', 'text-5xl'],
          defaultValue: 'text-3xl',
        },
        {
          id: 'weight',
          label: 'Font weight',
          options: ['font-normal', 'font-semibold', 'font-bold', 'font-black'],
          defaultValue: 'font-bold',
        },
      ],
    },
    quiz: quiz('installation', 'Setup check', [
      [
        'Which line imports Tailwind v4 in your CSS?',
        ['@tailwind base;', '@import "tailwindcss";', '@use tailwind;', '@include tailwind;'],
        1,
        'Tailwind v4 uses a single standard CSS import: @import "tailwindcss".',
      ],
      [
        'Which package provides the first-party Vite integration?',
        ['@tailwindcss/vite', 'vite-tailwind', 'tailwind-loader', '@vitejs/tailwind'],
        0,
        '@tailwindcss/vite is the official plugin for Vite.',
      ],
      [
        'Where is Tailwind v4 primarily configured?',
        [
          'tailwind.config.js only',
          'package.json',
          'In CSS using directives like @theme',
          'index.html',
        ],
        2,
        'v4 is CSS-first: you customise the theme with @theme and other directives in your stylesheet.',
      ],
    ]),
    summary: [
      'Install tailwindcss and @tailwindcss/vite.',
      'Add the plugin to vite.config and @import "tailwindcss" in CSS.',
      'Configuration is CSS-first and content detection is automatic.',
    ],
  },
  {
    id: 'utility-classes',
    pathId: 'beginner',
    order: 3,
    title: 'Utility Classes',
    description: 'Learn the naming conventions and how variants modify utilities.',
    durationMinutes: 12,
    tags: ['utilities', 'variants'],
    theory: [
      {
        type: 'paragraph',
        text: 'Most utilities follow a {property}-{value} pattern: p-4 sets padding, text-lg sets font size and bg-slate-100 sets background color.',
      },
      { type: 'heading', text: 'Variants' },
      {
        type: 'paragraph',
        text: 'Prefix a utility with a variant to apply it conditionally: hover:bg-sky-700, focus-visible:ring-2, md:flex, dark:text-white. Variants can be stacked, e.g. dark:md:hover:bg-slate-800.',
      },
      { type: 'heading', text: 'Arbitrary values' },
      {
        type: 'paragraph',
        text: 'When the design system lacks a value, use square brackets: top-[117px], bg-[#bada55] or grid-cols-[200px_1fr].',
      },
      {
        type: 'callout',
        tone: 'warning',
        text: 'Never build class names dynamically like `bg-${color}-500`. Tailwind scans source text, so always write complete class names.',
      },
    ],
    examples: [
      {
        title: 'Variants in action',
        description: 'Hover and focus states with stacked utilities.',
        code: '<a href="#" class="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-600">\n  Hover or focus me\n</a>',
      },
    ],
    preview: {
      instructions: 'Combine utilities to style the badge.',
      template:
        '<span class="inline-flex items-center {{bg}} {{padding}} {{radius}} text-sm font-medium">New feature</span>',
      controls: [
        {
          id: 'bg',
          label: 'Color',
          options: [
            'bg-sky-100 text-sky-800',
            'bg-emerald-100 text-emerald-800',
            'bg-amber-100 text-amber-900',
          ],
          defaultValue: 'bg-sky-100 text-sky-800',
        },
        {
          id: 'padding',
          label: 'Padding',
          options: ['px-2 py-0.5', 'px-3 py-1', 'px-4 py-1.5'],
          defaultValue: 'px-3 py-1',
        },
        {
          id: 'radius',
          label: 'Radius',
          options: ['rounded', 'rounded-md', 'rounded-full'],
          defaultValue: 'rounded-full',
        },
      ],
    },
    quiz: quiz('utility-classes', 'Utilities & variants', [
      [
        'Which class applies a background only on hover?',
        ['bg-hover-sky-700', 'hover:bg-sky-700', 'bg-sky-700:hover', 'on-hover-bg-sky-700'],
        1,
        'Variants are prefixes separated by a colon: hover:bg-sky-700.',
      ],
      [
        'How do you set an exact top offset of 117px?',
        ['top-117', 'top-[117px]', 'top(117px)', 'top-117px'],
        1,
        'Arbitrary values use square bracket notation.',
      ],
      [
        'Why should you avoid `bg-${color}-500`?',
        [
          'It is too slow',
          'Tailwind cannot detect dynamically constructed class names',
          'Template literals are not allowed in JSX',
          'It only works in dark mode',
        ],
        1,
        'Tailwind scans files as plain text, so it only generates classes that appear in full.',
      ],
    ]),
    summary: [
      'Utilities follow a predictable property-value naming scheme.',
      'Variants like hover:, md: and dark: apply utilities conditionally and can be stacked.',
      'Use arbitrary values sparingly and always write complete class names.',
    ],
  },
  {
    id: 'colors',
    pathId: 'beginner',
    order: 4,
    title: 'Colors',
    description: 'Use the default palette, opacity modifiers and accessible contrast.',
    durationMinutes: 10,
    tags: ['colors', 'design-tokens'],
    theory: [
      {
        type: 'paragraph',
        text: 'Tailwind ships a curated palette (slate, gray, red, amber, emerald, sky, indigo, violet, rose…) with shades from 50 to 950. Apply them with text-, bg-, border-, ring-, fill- and more.',
      },
      {
        type: 'paragraph',
        text: 'Adjust transparency with the opacity modifier: bg-sky-500/20 renders sky-500 at 20% opacity.',
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'For WCAG AA body text, pair light backgrounds with 700+ shades and dark backgrounds with 200–300 shades.',
      },
    ],
    examples: [
      {
        title: 'Tinted alert',
        description: 'Opacity modifiers create soft tinted surfaces.',
        code: '<div class="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-amber-900">\n  Your trial ends in 3 days.\n</div>',
      },
    ],
    preview: {
      instructions: 'Pick background and text colors — keep the contrast readable!',
      template:
        '<div class="{{bg}} {{text}} rounded-xl p-6 text-lg font-semibold">Accessible color pairing</div>',
      controls: [
        {
          id: 'bg',
          label: 'Background',
          options: ['bg-white', 'bg-slate-900', 'bg-sky-100', 'bg-rose-500', 'bg-emerald-600'],
          defaultValue: 'bg-slate-900',
        },
        {
          id: 'text',
          label: 'Text',
          options: ['text-white', 'text-slate-900', 'text-sky-800', 'text-amber-300'],
          defaultValue: 'text-white',
        },
      ],
    },
    quiz: quiz('colors', 'Color utilities', [
      [
        'What does bg-sky-500/20 do?',
        [
          'Sets 20px padding',
          'Applies sky-500 at 20% opacity',
          'Uses shade 520',
          'Adds a 20% border',
        ],
        1,
        'The /value suffix is the opacity modifier.',
      ],
      [
        'Which utility sets text color?',
        ['color-red-600', 'font-red-600', 'text-red-600', 'fg-red-600'],
        2,
        'Text color uses the text- prefix.',
      ],
      [
        'Which shade range is lightest?',
        ['900–950', '500–600', '50–100', '700–800'],
        2,
        'Lower numbers are lighter; 50 is the lightest shade.',
      ],
    ]),
    summary: [
      'Every color has shades 50–950 and works with text-, bg-, border- and ring-.',
      'Use /opacity modifiers for tints.',
      'Always check contrast for accessibility.',
    ],
  },
  {
    id: 'spacing',
    pathId: 'beginner',
    order: 5,
    title: 'Spacing',
    description: 'Master padding, margin and gap with the spacing scale.',
    durationMinutes: 12,
    tags: ['spacing', 'layout'],
    theory: [
      {
        type: 'paragraph',
        text: 'The spacing scale is based on 0.25rem units: p-1 is 0.25rem (4px), p-4 is 1rem (16px), p-8 is 2rem. Padding uses p-, margin uses m-.',
      },
      {
        type: 'list',
        items: [
          'Axis: px-4 (left + right), py-2 (top + bottom).',
          'Sides: pt-, pr-, pb-, pl-, and logical ps- / pe-.',
          'Negative margins: -mt-4.',
          'space-y-4 and gap-4 add consistent spacing between children.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Prefer gap- on flex and grid containers over margins on children — it is simpler and never collapses.',
      },
    ],
    examples: [
      {
        title: 'Stacked list',
        description: 'space-y spaces children vertically.',
        code: '<ul class="space-y-2">\n  <li class="rounded bg-slate-100 px-4 py-2">One</li>\n  <li class="rounded bg-slate-100 px-4 py-2">Two</li>\n  <li class="rounded bg-slate-100 px-4 py-2">Three</li>\n</ul>',
      },
    ],
    preview: {
      instructions: 'Adjust padding and margin of the inner box.',
      template:
        '<div class="rounded-lg bg-sky-100 dark:bg-sky-950"><div class="{{margin}} {{padding}} rounded-md bg-sky-600 text-white">Content box</div></div>',
      controls: [
        {
          id: 'padding',
          label: 'Padding',
          options: ['p-0', 'p-2', 'p-4', 'p-8'],
          defaultValue: 'p-4',
        },
        {
          id: 'margin',
          label: 'Margin',
          options: ['m-0', 'm-2', 'm-4', 'm-8'],
          defaultValue: 'm-4',
        },
      ],
    },
    quiz: quiz('spacing', 'Spacing scale', [
      [
        'How much padding does p-4 apply by default?',
        ['4px', '0.5rem', '1rem', '4rem'],
        2,
        'Each step is 0.25rem, so 4 × 0.25rem = 1rem.',
      ],
      [
        'Which class adds horizontal padding only?',
        ['py-4', 'px-4', 'ph-4', 'p-x-4'],
        1,
        'px- applies padding on the x-axis (left and right).',
      ],
      [
        'What is the recommended way to space flex children?',
        ['Margins on every child', 'gap- on the container', 'Line breaks', 'Absolute positioning'],
        1,
        'gap- is applied once on the parent and handles all child spacing.',
      ],
    ]),
    summary: [
      'Spacing uses a 0.25rem scale.',
      'p-/m- with axis (x/y) and side (t/r/b/l) modifiers.',
      'Use gap- and space- for spacing between siblings.',
    ],
  },
  {
    id: 'typography',
    pathId: 'beginner',
    order: 6,
    title: 'Typography',
    description: 'Font size, weight, leading, tracking and text alignment.',
    durationMinutes: 12,
    tags: ['typography', 'text'],
    theory: [
      {
        type: 'paragraph',
        text: 'Typography utilities control every aspect of text: text-sm → text-9xl for size, font-light → font-black for weight, leading- for line height and tracking- for letter spacing.',
      },
      {
        type: 'paragraph',
        text: 'Combine size and line-height in one class with the slash syntax: text-lg/7.',
      },
      {
        type: 'list',
        items: [
          'text-left / text-center / text-right',
          'uppercase, lowercase, capitalize',
          'truncate and line-clamp-3',
          'text-balance for nicer headlines',
        ],
      },
    ],
    examples: [
      {
        title: 'Article heading',
        description: 'A typographic hierarchy built with utilities.',
        code: '<p class="text-sm font-semibold uppercase tracking-wide text-sky-700">Guides</p>\n<h2 class="mt-2 text-3xl font-bold tracking-tight text-balance text-slate-900">Designing with a type scale</h2>\n<p class="mt-4 text-lg/8 text-slate-600">Consistent sizes create rhythm and hierarchy.</p>',
      },
    ],
    preview: {
      instructions: 'Tune size, weight and leading.',
      template:
        '<p class="{{size}} {{weight}} {{leading}} max-w-md">Typography sets the tone of your interface. Great type is readable, rhythmic and calm.</p>',
      controls: [
        {
          id: 'size',
          label: 'Size',
          options: ['text-sm', 'text-base', 'text-xl', 'text-3xl'],
          defaultValue: 'text-xl',
        },
        {
          id: 'weight',
          label: 'Weight',
          options: ['font-light', 'font-normal', 'font-semibold', 'font-bold'],
          defaultValue: 'font-normal',
        },
        {
          id: 'leading',
          label: 'Leading',
          options: ['leading-tight', 'leading-normal', 'leading-relaxed', 'leading-loose'],
          defaultValue: 'leading-relaxed',
        },
      ],
    },
    quiz: quiz('typography', 'Typography utilities', [
      [
        'Which class sets line height?',
        ['line-6', 'leading-6', 'height-6', 'lh-6'],
        1,
        'Line height utilities use the leading- prefix.',
      ],
      [
        'What does text-lg/7 do?',
        [
          'Sets opacity to 70%',
          'Sets font size lg and line height 7',
          'Sets 7 lines max',
          'Nothing',
        ],
        1,
        'The slash syntax combines font-size and line-height.',
      ],
      [
        'Which utility increases letter spacing?',
        ['tracking-wide', 'spacing-wide', 'letter-wide', 'kerning-wide'],
        0,
        'Letter spacing is controlled by tracking-.',
      ],
    ]),
    summary: [
      'text- sets size, font- sets weight, leading- sets line height.',
      'tracking- adjusts letter spacing.',
      'Use text-balance and line-clamp for polished text layouts.',
    ],
  },
];
