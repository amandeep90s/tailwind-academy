import type { Lesson } from '@/types';
import { quiz } from './helpers.ts';

export const advancedLessons: Lesson[] = [
  {
    id: 'custom-themes',
    pathId: 'advanced',
    order: 1,
    title: 'Custom Themes',
    description: 'Extend and override design tokens with @theme.',
    durationMinutes: 15,
    tags: ['theming', 'tokens'],
    theory: [
      {
        type: 'paragraph',
        text: 'In Tailwind v4 design tokens are CSS variables declared in @theme. Each variable namespace generates utilities: --color-* creates bg-*, text-*; --font-* creates font-*; --breakpoint-* creates responsive variants.',
      },
      {
        type: 'code',
        language: 'css',
        code: '@import "tailwindcss";\n\n@theme {\n  --color-brand-500: oklch(0.62 0.19 255);\n  --color-brand-600: oklch(0.55 0.2 255);\n  --font-display: "Satoshi", sans-serif;\n  --breakpoint-3xl: 120rem;\n}',
      },
      {
        type: 'paragraph',
        text: 'You can now write bg-brand-500, font-display and 3xl:grid-cols-6. Tokens are also exposed as CSS variables for use anywhere.',
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Use @theme inline when a token references another CSS variable, e.g. for runtime theming.',
      },
    ],
    examples: [
      {
        title: 'Semantic tokens',
        description: 'Map semantic names to CSS variables for runtime theme switching.',
        code: ':root { --surface: white; }\n.dark { --surface: #0f172a; }\n\n@theme inline {\n  --color-surface: var(--surface);\n}',
      },
    ],
    preview: {
      instructions: 'Preview different brand palettes on the same component.',
      template:
        '<div class="rounded-xl p-6 text-white {{brand}}"><p class="text-sm opacity-80">Brand token</p><p class="text-2xl font-bold">Acme UI</p></div>',
      controls: [
        {
          id: 'brand',
          label: 'Brand palette',
          options: [
            'bg-linear-to-r from-sky-500 to-indigo-600',
            'bg-linear-to-r from-emerald-500 to-teal-600',
            'bg-linear-to-r from-rose-500 to-orange-500',
          ],
          defaultValue: 'bg-linear-to-r from-sky-500 to-indigo-600',
        },
      ],
    },
    quiz: quiz('custom-themes', 'Theme tokens', [
      [
        'Where are v4 design tokens defined?',
        ['tailwind.config.js', '@theme block in CSS', 'index.html', 'postcss.config.js'],
        1,
        'v4 tokens are CSS variables in @theme.',
      ],
      [
        'Which variable produces bg-brand-500?',
        ['--bg-brand-500', '--color-brand-500', '--brand-500', '--tw-brand-500'],
        1,
        'The --color-* namespace generates color utilities.',
      ],
      [
        'When should you use @theme inline?',
        ['Always', 'When tokens reference other CSS variables', 'For fonts only', 'Never'],
        1,
        'inline makes utilities use the referenced variable value directly.',
      ],
    ]),
    summary: [
      '@theme declares tokens that generate utilities.',
      'Namespaces (--color-, --font-, --breakpoint-) determine utility types.',
      'Use semantic tokens + CSS variables for runtime themes.',
    ],
  },
  {
    id: 'plugins',
    pathId: 'advanced',
    order: 2,
    title: 'Plugins & Custom Utilities',
    description: 'Add utilities, variants and official plugins.',
    durationMinutes: 14,
    tags: ['plugins', 'extensibility'],
    theory: [
      {
        type: 'paragraph',
        text: 'Add custom utilities with @utility â€” they work with every variant automatically.',
      },
      {
        type: 'code',
        language: 'css',
        code: '@utility content-auto {\n  content-visibility: auto;\n}\n\n@custom-variant pointer-coarse (@media (pointer: coarse));',
      },
      { type: 'paragraph', text: 'Load official or third-party JS plugins with @plugin:' },
      {
        type: 'code',
        language: 'css',
        code: '@plugin "@tailwindcss/typography";\n@plugin "@tailwindcss/forms";',
      },
      {
        type: 'callout',
        tone: 'info',
        text: 'The typography plugin adds prose classes for beautifully styled long-form content.',
      },
    ],
    examples: [
      {
        title: 'Prose content',
        description: 'With @tailwindcss/typography installed.',
        code: '<article class="prose lg:prose-lg dark:prose-invert">\n  <h1>Release notes</h1>\n  <p>All markdown content is styled automatically.</p>\n</article>',
      },
    ],
    preview: {
      instructions:
        'Built-in utilities can be combined into a custom utility, e.g. a â€œglassâ€ effect.',
      template:
        '<div class="rounded-2xl bg-linear-to-br from-fuchsia-500 to-sky-500 p-8"><div class="{{glass}} rounded-xl p-6 text-white">Glass card</div></div>',
      controls: [
        {
          id: 'glass',
          label: 'Glass strength',
          options: [
            'bg-white/10 backdrop-blur-sm',
            'bg-white/20 backdrop-blur-md',
            'bg-white/30 backdrop-blur-xl ring-1 ring-white/40',
          ],
          defaultValue: 'bg-white/20 backdrop-blur-md',
        },
      ],
    },
    quiz: quiz('plugins', 'Extending Tailwind', [
      [
        'Which directive registers a custom utility?',
        ['@apply', '@utility', '@layer utilities only', '@extend'],
        1,
        '@utility registers a utility that supports variants.',
      ],
      [
        'How do you load a JS plugin in v4?',
        ['plugins: [] in config', '@plugin "name";', 'import in main.tsx', '@use plugin'],
        1,
        'Use the @plugin directive in your CSS.',
      ],
      [
        'Which plugin provides prose classes?',
        [
          '@tailwindcss/forms',
          '@tailwindcss/typography',
          '@tailwindcss/aspect-ratio',
          '@tailwindcss/prose',
        ],
        1,
        '@tailwindcss/typography provides prose.',
      ],
    ]),
    summary: [
      '@utility adds variant-aware utilities.',
      '@custom-variant creates new variants.',
      '@plugin loads JavaScript plugins.',
    ],
  },
  {
    id: 'design-systems',
    pathId: 'advanced',
    order: 3,
    title: 'Design Systems',
    description: 'Turn utilities into consistent, reusable components and variants.',
    durationMinutes: 16,
    tags: ['design-systems', 'components'],
    theory: [
      {
        type: 'paragraph',
        text: 'A design system turns tokens into components. In React, encapsulate class combinations in components and express variants declaratively with a library such as class-variance-authority (cva).',
      },
      {
        type: 'code',
        language: 'js',
        code: "const button = cva('inline-flex items-center rounded-md font-medium', {\n  variants: {\n    intent: { primary: 'bg-sky-600 text-white', ghost: 'hover:bg-slate-100' },\n    size: { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4' },\n  },\n  defaultVariants: { intent: 'primary', size: 'md' },\n});",
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Use tailwind-merge so consumers can override classes safely: cn(button(), className).',
      },
    ],
    examples: [
      {
        title: 'Variant matrix',
        description: 'The same component rendered with different variants.',
        code: '<div class="flex gap-2">\n  <button class="h-8 rounded-md bg-sky-600 px-3 text-sm text-white">Primary</button>\n  <button class="h-8 rounded-md px-3 text-sm ring-1 ring-slate-300">Outline</button>\n  <button class="h-8 rounded-md px-3 text-sm hover:bg-slate-100">Ghost</button>\n</div>',
      },
    ],
    preview: {
      instructions: 'Explore the button variant matrix.',
      template:
        '<button class="inline-flex items-center rounded-md font-medium {{intent}} {{size}}">Design system button</button>',
      controls: [
        {
          id: 'intent',
          label: 'Intent',
          options: [
            'bg-sky-600 text-white hover:bg-sky-700',
            'bg-white text-slate-900 ring-1 ring-slate-300',
            'bg-rose-600 text-white hover:bg-rose-700',
          ],
          defaultValue: 'bg-sky-600 text-white hover:bg-sky-700',
        },
        {
          id: 'size',
          label: 'Size',
          options: ['h-8 px-3 text-sm', 'h-10 px-4', 'h-12 px-6 text-lg'],
          defaultValue: 'h-10 px-4',
        },
      ],
    },
    quiz: quiz('design-systems', 'Design systems', [
      [
        'What does cva help with?',
        ['Animations', 'Declarative class variants', 'Routing', 'State'],
        1,
        'class-variance-authority maps variant props to class strings.',
      ],
      [
        'Why use tailwind-merge?',
        [
          'Faster builds',
          'Resolve conflicting utilities when overriding',
          'Minify CSS',
          'Add plugins',
        ],
        1,
        'twMerge removes conflicting classes so the last one wins.',
      ],
      [
        'Where should design tokens live?',
        [
          'Hard-coded per component',
          'In the theme (@theme)',
          'In localStorage',
          'In HTML comments',
        ],
        1,
        'Tokens belong in the theme so every component shares them.',
      ],
    ]),
    summary: [
      'Encapsulate utilities in components.',
      'Model variants declaratively with cva.',
      'Merge overrides safely with tailwind-merge.',
    ],
  },
  {
    id: 'performance',
    pathId: 'advanced',
    order: 4,
    title: 'Performance',
    description: 'Keep CSS tiny and rendering fast.',
    durationMinutes: 12,
    tags: ['performance', 'optimization'],
    theory: [
      {
        type: 'paragraph',
        text: 'Tailwind only generates CSS for classes it finds in your source, so production bundles are typically under 10â€“15kB gzipped.',
      },
      {
        type: 'list',
        items: [
          'Never construct class names dynamically â€” they are not detected.',
          'Use @source to add paths (e.g. a component library in node_modules) and @source not to exclude them.',
          'Prefer transform/opacity animations (GPU friendly) over layout properties.',
          'Use content-visibility and lazy-loaded routes for large pages.',
        ],
      },
      {
        type: 'code',
        language: 'css',
        code: '@import "tailwindcss";\n@source "../node_modules/@acme/ui";\n@source not "./legacy";',
      },
    ],
    examples: [
      {
        title: 'GPU-friendly animation',
        description: 'Animate transform and opacity rather than top/left.',
        code: '<div class="transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">Lift</div>',
      },
    ],
    preview: {
      instructions: 'Compare transition timings â€” shorter durations feel snappier.',
      template:
        '<div class="w-40 rounded-lg bg-indigo-600 p-4 text-center text-white transition-transform hover:translate-x-24 {{duration}}">Hover me</div>',
      controls: [
        {
          id: 'duration',
          label: 'Duration',
          options: ['duration-75', 'duration-150', 'duration-300', 'duration-700'],
          defaultValue: 'duration-300',
        },
      ],
    },
    quiz: quiz('performance', 'Performance', [
      [
        'How does Tailwind keep CSS small?',
        ['Gzip only', 'Generating only classes found in source', 'Removing comments', 'Using CDN'],
        1,
        'Tailwind scans sources and emits only used utilities.',
      ],
      [
        'Which directive includes extra source paths?',
        ['@include', '@source', '@scan', '@content'],
        1,
        '@source registers additional paths to scan.',
      ],
      [
        'Which properties are cheapest to animate?',
        ['width/height', 'top/left', 'transform/opacity', 'margin'],
        2,
        'transform and opacity avoid layout and paint.',
      ],
    ]),
    summary: [
      'Only used classes are generated.',
      'Control scanning with @source.',
      'Animate transform/opacity and respect motion-reduce.',
    ],
  },
];
