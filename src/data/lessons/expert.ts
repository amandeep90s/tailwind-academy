import type { Lesson } from '@/types';
import { quiz } from './helpers.ts';

export const expertLessons: Lesson[] = [
  {
    id: 'scalable-architecture',
    pathId: 'expert',
    order: 1,
    title: 'Scalable Architecture',
    description: 'Organise styles for large codebases and many teams.',
    durationMinutes: 18,
    tags: ['architecture', 'scale'],
    theory: [
      {
        type: 'paragraph',
        text: 'At scale the main risks are inconsistency and duplication. Structure your CSS in layers: tokens (@theme), base styles (@layer base), component primitives (React components) and page compositions.',
      },
      {
        type: 'list',
        items: [
          'Single source of truth: one shared theme package consumed by every app.',
          'Feature-based folders keep components close to their domain.',
          'Lint for consistency with prettier-plugin-tailwindcss (class sorting).',
          'Document patterns in a living component library (Storybook or similar).',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        text: 'Avoid @apply-heavy CSS files that recreate BEM — you lose the co-location benefits of utilities.',
      },
    ],
    examples: [
      {
        title: 'Shared theme package',
        description: 'Apps import a shared stylesheet that defines tokens.',
        code: '/* packages/theme/theme.css */\n@theme {\n  --color-brand-600: oklch(0.55 0.2 255);\n  --radius-card: 1rem;\n}\n\n/* apps/web/src/index.css */\n@import "tailwindcss";\n@import "@acme/theme/theme.css";',
      },
    ],
    preview: {
      instructions: 'Layered architecture visualised.',
      template:
        '<div class="space-y-2 {{density}}"><div class="rounded bg-sky-600 p-3 text-white">Pages</div><div class="rounded bg-indigo-600 p-3 text-white">Features</div><div class="rounded bg-violet-600 p-3 text-white">Components</div><div class="rounded bg-fuchsia-600 p-3 text-white">Tokens</div></div>',
      controls: [
        {
          id: 'density',
          label: 'Density',
          options: ['text-sm', 'text-base', 'text-lg'],
          defaultValue: 'text-base',
        },
      ],
    },
    quiz: quiz('scalable-architecture', 'Architecture', [
      [
        'What should be the single source of truth for design decisions?',
        ['Each component', 'A shared theme', 'The CSS reset', 'Inline styles'],
        1,
        'A shared theme keeps every app consistent.',
      ],
      [
        'What does prettier-plugin-tailwindcss do?',
        ['Minifies CSS', 'Sorts classes consistently', 'Adds dark mode', 'Generates components'],
        1,
        'It sorts utility classes in a canonical order.',
      ],
      [
        'Why avoid heavy @apply usage?',
        [
          'It is deprecated',
          'It recreates the problems utilities solve',
          'It breaks builds',
          'It is slower to type',
        ],
        1,
        '@apply-heavy CSS reintroduces naming and indirection.',
      ],
    ]),
    summary: [
      'Layer tokens → base → components → pages.',
      'Share a theme package across apps.',
      'Automate consistency with linting and formatting.',
    ],
  },
  {
    id: 'enterprise-design-systems',
    pathId: 'expert',
    order: 2,
    title: 'Enterprise Design Systems',
    description: 'Multi-brand theming, governance and accessibility at scale.',
    durationMinutes: 18,
    tags: ['enterprise', 'multi-brand'],
    theory: [
      {
        type: 'paragraph',
        text: 'Enterprise systems often support several brands and modes. Model three token tiers: primitive (blue-600), semantic (color-primary) and component (button-bg). Brands swap semantic values via CSS variables.',
      },
      {
        type: 'code',
        language: 'css',
        code: '[data-brand="acme"] { --primary: oklch(0.55 0.2 255); }\n[data-brand="globex"] { --primary: oklch(0.6 0.18 150); }\n\n@theme inline { --color-primary: var(--primary); }',
      },
      {
        type: 'list',
        items: [
          'Version tokens and components with semver.',
          'Automate visual regression testing.',
          'Bake WCAG AA contrast checks into CI.',
          'Publish usage guidelines alongside code.',
        ],
      },
    ],
    examples: [
      {
        title: 'Brand switching',
        description: 'Same markup, different brand via data attribute.',
        code: '<div data-brand="globex">\n  <button class="rounded-md bg-primary px-4 py-2 text-white">Globex action</button>\n</div>',
      },
    ],
    preview: {
      instructions: 'Switch brands while keeping the component identical.',
      template:
        '<div class="rounded-xl ring-1 ring-slate-200 p-6 dark:ring-slate-700"><p class="text-sm text-slate-500 dark:text-slate-400">Primary action</p><button class="mt-3 rounded-md px-4 py-2 font-semibold text-white {{brand}}">Continue</button></div>',
      controls: [
        {
          id: 'brand',
          label: 'Brand',
          options: ['bg-sky-700', 'bg-emerald-700', 'bg-violet-700', 'bg-rose-700'],
          defaultValue: 'bg-sky-700',
        },
      ],
    },
    quiz: quiz('enterprise-design-systems', 'Enterprise systems', [
      [
        'Which token tier would “color-primary” belong to?',
        ['Primitive', 'Semantic', 'Component', 'Utility'],
        1,
        'Semantic tokens describe intent rather than raw value.',
      ],
      [
        'How can multiple brands share components?',
        [
          'Fork components',
          'Swap semantic CSS variables',
          'Use !important',
          'Separate Tailwind builds per component',
        ],
        1,
        'Brands override variable values; components stay unchanged.',
      ],
      [
        'What protects against accidental visual changes?',
        ['Unit tests only', 'Visual regression testing', 'Code comments', 'Manual QA only'],
        1,
        'Visual regression tests catch unintended UI diffs.',
      ],
    ]),
    summary: [
      'Use primitive → semantic → component tokens.',
      'Brands swap CSS variables, not components.',
      'Govern with versioning, visual tests and a11y checks.',
    ],
  },
  {
    id: 'component-libraries',
    pathId: 'expert',
    order: 3,
    title: 'Building Component Libraries',
    description: 'Ship accessible, composable, Tailwind-powered component packages.',
    durationMinutes: 20,
    tags: ['libraries', 'accessibility'],
    theory: [
      {
        type: 'paragraph',
        text: 'Great libraries separate behaviour from styling. Headless primitives (Radix UI, React Aria, Headless UI) handle accessibility and keyboard interaction; Tailwind handles the look. This is the approach used by shadcn/ui.',
      },
      {
        type: 'list',
        items: [
          'Expose className and merge with tailwind-merge.',
          'Support asChild / polymorphism for flexible semantics.',
          'Use data-* attributes for state styling: data-[state=open]:rotate-180.',
          'Tell consumers to @source your package so classes are detected.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Style ARIA states directly: aria-expanded:bg-slate-100 or aria-invalid:border-red-500.',
      },
    ],
    examples: [
      {
        title: 'Data-attribute styling',
        description: 'Radix exposes state via data attributes.',
        code: '<button data-state="open" class="rounded-md px-3 py-2 data-[state=open]:bg-slate-900 data-[state=open]:text-white">\n  Menu\n</button>',
      },
    ],
    preview: {
      instructions: 'Toggle the simulated state of a disclosure button.',
      template:
        '<button class="inline-flex items-center gap-2 rounded-md px-4 py-2 ring-1 ring-slate-300 {{state}}">Accordion trigger <span aria-hidden="true">▾</span></button>',
      controls: [
        {
          id: 'state',
          label: 'State',
          options: ['bg-white text-slate-900', 'bg-slate-900 text-white'],
          defaultValue: 'bg-white text-slate-900',
        },
      ],
    },
    quiz: quiz('component-libraries', 'Component libraries', [
      [
        'What do headless primitives provide?',
        ['Styles', 'Behaviour and accessibility', 'Icons', 'Routing'],
        1,
        'Headless libraries provide behaviour; you bring the styles.',
      ],
      [
        'How do you style an element when data-state="open"?',
        ['open:', 'data-[state=open]:', 'state-open:', 'aria-open:'],
        1,
        'Arbitrary data variants match data attributes.',
      ],
      [
        'What must consumers do for a library shipped in node_modules?',
        ['Nothing', 'Add @source for the package', 'Copy the CSS manually', 'Disable scanning'],
        1,
        'node_modules is ignored by default; @source opts it in.',
      ],
    ]),
    summary: [
      'Combine headless behaviour with Tailwind styling.',
      'Support className merging and data/aria variants.',
      'Document @source requirements for consumers.',
    ],
  },
];
