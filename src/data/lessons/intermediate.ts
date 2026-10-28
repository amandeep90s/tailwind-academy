import type { Lesson } from '@/types';
import { quiz } from './helpers.ts';

export const intermediateLessons: Lesson[] = [
  {
    id: 'flexbox',
    pathId: 'intermediate',
    order: 1,
    title: 'Flexbox',
    description: 'Build one-dimensional layouts with flex, justify and items.',
    durationMinutes: 15,
    tags: ['layout', 'flexbox'],
    theory: [
      {
        type: 'paragraph',
        text: 'Add flex to a container to lay out its children in a row. Switch direction with flex-col, distribute space with justify-* and align on the cross axis with items-*.',
      },
      {
        type: 'list',
        items: [
          'flex-row / flex-col — main axis direction',
          'justify-start | center | between | around | evenly — main axis distribution',
          'items-start | center | end | stretch | baseline — cross axis alignment',
          'flex-1, grow, shrink-0 — how children size themselves',
          'flex-wrap — allow items to wrap onto new lines',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Centering anything: flex items-center justify-center.',
      },
    ],
    examples: [
      {
        title: 'Navbar',
        description: 'Logo left, links right with justify-between.',
        code: '<nav class="flex items-center justify-between rounded-lg bg-slate-900 px-6 py-3 text-white">\n  <span class="font-bold">Brand</span>\n  <div class="flex gap-4 text-sm">\n    <a href="#">Docs</a><a href="#">Pricing</a><a href="#">Blog</a>\n  </div>\n</nav>',
      },
    ],
    preview: {
      instructions: 'Change direction, justify and align to see how flex distributes the boxes.',
      template:
        '<div class="flex {{direction}} {{justify}} {{align}} h-56 gap-3 rounded-lg bg-slate-100 p-3 dark:bg-slate-800"><div class="h-12 w-12 rounded bg-sky-500"></div><div class="h-16 w-12 rounded bg-indigo-500"></div><div class="h-10 w-12 rounded bg-violet-500"></div></div>',
      controls: [
        {
          id: 'direction',
          label: 'Direction',
          options: ['flex-row', 'flex-col'],
          defaultValue: 'flex-row',
        },
        {
          id: 'justify',
          label: 'Justify content',
          options: [
            'justify-start',
            'justify-center',
            'justify-between',
            'justify-evenly',
            'justify-end',
          ],
          defaultValue: 'justify-center',
        },
        {
          id: 'align',
          label: 'Align items',
          options: ['items-start', 'items-center', 'items-end', 'items-stretch'],
          defaultValue: 'items-center',
        },
      ],
    },
    quiz: quiz('flexbox', 'Flexbox mastery', [
      [
        'Which utility applies display: flex?',
        ['flex', 'grid', 'block', 'inline'],
        0,
        'flex sets display: flex on the element.',
      ],
      [
        'Which utility pushes items to opposite ends?',
        ['justify-center', 'justify-between', 'items-between', 'space-x-full'],
        1,
        'justify-between places equal space between items, pushing the first and last to the edges.',
      ],
      [
        'How do you vertically center items in a flex row?',
        ['justify-center', 'align-middle', 'items-center', 'content-center'],
        2,
        'items-center aligns items on the cross axis, which is vertical for rows.',
      ],
    ]),
    summary: [
      'flex enables flexbox; flex-col switches the axis.',
      'justify-* distributes along the main axis; items-* aligns on the cross axis.',
      'Use gap- for spacing and flex-1 to fill space.',
    ],
  },
  {
    id: 'grid',
    pathId: 'intermediate',
    order: 2,
    title: 'CSS Grid',
    description: 'Create two-dimensional layouts with grid columns, rows and spans.',
    durationMinutes: 15,
    tags: ['layout', 'grid'],
    theory: [
      {
        type: 'paragraph',
        text: 'grid creates a grid container. grid-cols-3 defines three equal columns and gap-4 adds gutters. Children can span multiple tracks with col-span-2 or row-span-2.',
      },
      {
        type: 'list',
        items: [
          'grid-cols-{n} / grid-rows-{n}',
          'col-span-{n}, col-start-{n}',
          'gap-x-*, gap-y-*',
          'Arbitrary templates: grid-cols-[240px_1fr]',
          'auto-rows-fr for equal-height rows',
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        text: 'Use grid for two-dimensional page layout and flex for one-dimensional alignment.',
      },
    ],
    examples: [
      {
        title: 'Bento grid',
        description: 'Spans create a dynamic dashboard layout.',
        code: '<div class="grid grid-cols-3 gap-4">\n  <div class="col-span-2 rounded-lg bg-sky-500 p-6 text-white">Revenue</div>\n  <div class="row-span-2 rounded-lg bg-indigo-500 p-6 text-white">Activity</div>\n  <div class="rounded-lg bg-violet-500 p-6 text-white">Users</div>\n  <div class="rounded-lg bg-fuchsia-500 p-6 text-white">Orders</div>\n</div>',
      },
    ],
    preview: {
      instructions: 'Change columns and gap to reshape the grid.',
      template:
        '<div class="grid {{cols}} {{gap}}"><div class="rounded bg-sky-500 p-4 text-center text-white">1</div><div class="rounded bg-sky-500 p-4 text-center text-white">2</div><div class="rounded bg-sky-500 p-4 text-center text-white">3</div><div class="rounded bg-indigo-500 p-4 text-center text-white">4</div><div class="rounded bg-indigo-500 p-4 text-center text-white">5</div><div class="rounded bg-indigo-500 p-4 text-center text-white">6</div></div>',
      controls: [
        {
          id: 'cols',
          label: 'Columns',
          options: ['grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-6'],
          defaultValue: 'grid-cols-3',
        },
        {
          id: 'gap',
          label: 'Gap',
          options: ['gap-0', 'gap-2', 'gap-4', 'gap-8'],
          defaultValue: 'gap-4',
        },
      ],
    },
    quiz: quiz('grid', 'Grid fundamentals', [
      [
        'Which class creates three equal columns?',
        ['cols-3', 'grid-cols-3', 'grid-3', 'columns-3-grid'],
        1,
        'grid-cols-3 sets grid-template-columns: repeat(3, minmax(0, 1fr)).',
      ],
      [
        'How does an item span two columns?',
        ['span-2', 'col-2', 'col-span-2', 'grid-span-2'],
        2,
        'col-span-2 makes the item span two column tracks.',
      ],
      [
        'When is grid preferable to flex?',
        ['One-dimensional rows', 'Two-dimensional layouts', 'Centering text', 'Never'],
        1,
        'Grid controls rows and columns at the same time.',
      ],
    ]),
    summary: [
      'grid + grid-cols-* defines columns.',
      'col-span-* / row-span-* let items span tracks.',
      'Use arbitrary templates for complex layouts.',
    ],
  },
  {
    id: 'responsive-design',
    pathId: 'intermediate',
    order: 3,
    title: 'Responsive Design',
    description: 'Mobile-first breakpoints and container queries.',
    durationMinutes: 14,
    tags: ['responsive', 'breakpoints'],
    theory: [
      {
        type: 'paragraph',
        text: 'Tailwind is mobile-first: unprefixed utilities apply to all screens, and prefixed utilities (sm:, md:, lg:, xl:, 2xl:) apply at that breakpoint and above.',
      },
      {
        type: 'list',
        items: [
          'sm: 40rem (640px)',
          'md: 48rem (768px)',
          'lg: 64rem (1024px)',
          'xl: 80rem (1280px)',
          '2xl: 96rem (1536px)',
        ],
      },
      {
        type: 'paragraph',
        text: 'Container queries let components respond to their parent size: mark a parent with @container and use @md:, @lg: variants on children.',
      },
      {
        type: 'callout',
        tone: 'warning',
        text: 'sm: does not mean “small screens”. It means “640px and up”. Style mobile with unprefixed classes.',
      },
    ],
    examples: [
      {
        title: 'Responsive card grid',
        description: '1 column on mobile, 2 on tablet, 4 on desktop.',
        code: '<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">\n  <div class="rounded-lg bg-slate-100 p-6">A</div>\n  <div class="rounded-lg bg-slate-100 p-6">B</div>\n  <div class="rounded-lg bg-slate-100 p-6">C</div>\n  <div class="rounded-lg bg-slate-100 p-6">D</div>\n</div>',
      },
    ],
    preview: {
      instructions: 'Simulate how the layout changes at different breakpoints.',
      template:
        '<div class="grid {{layout}} gap-3"><div class="rounded bg-emerald-500 p-4 text-white">Card</div><div class="rounded bg-emerald-500 p-4 text-white">Card</div><div class="rounded bg-emerald-500 p-4 text-white">Card</div><div class="rounded bg-emerald-500 p-4 text-white">Card</div></div>',
      controls: [
        {
          id: 'layout',
          label: 'Simulated breakpoint',
          options: ['grid-cols-1', 'grid-cols-2', 'grid-cols-4'],
          defaultValue: 'grid-cols-2',
        },
      ],
    },
    quiz: quiz('responsive-design', 'Breakpoints', [
      [
        'What does md:flex mean?',
        [
          'Flex only on medium screens',
          'Flex at 768px and wider',
          'Flex below 768px',
          'Flex on mobile',
        ],
        1,
        'Breakpoint variants are min-width: they apply at that size and above.',
      ],
      [
        'How do you style mobile devices?',
        ['With mobile: prefix', 'With sm: prefix', 'With unprefixed utilities', 'With xs: prefix'],
        2,
        'Tailwind is mobile-first, so base utilities target mobile.',
      ],
      [
        'Which marks an element as a container query context?',
        ['container', '@container', 'cq', 'query-container'],
        1,
        '@container enables @sm:, @md: … variants on descendants.',
      ],
    ]),
    summary: [
      'Breakpoints are min-width and mobile-first.',
      'Stack prefixes to progressively enhance layouts.',
      'Container queries make components self-responsive.',
    ],
  },
  {
    id: 'dark-mode',
    pathId: 'intermediate',
    order: 4,
    title: 'Dark Mode',
    description: 'Style for dark themes with the dark: variant and class strategy.',
    durationMinutes: 10,
    tags: ['dark-mode', 'theming'],
    theory: [
      {
        type: 'paragraph',
        text: 'The dark: variant applies utilities when dark mode is active. By default it follows prefers-color-scheme. For a manual toggle, override the variant in CSS.',
      },
      {
        type: 'code',
        language: 'css',
        code: '@import "tailwindcss";\n@custom-variant dark (&:where(.dark, .dark *));',
      },
      {
        type: 'paragraph',
        text: 'Then toggle a dark class on <html> and persist the choice in localStorage — exactly how this app implements Light / Dark / System themes.',
      },
    ],
    examples: [
      {
        title: 'Theme-aware card',
        description: 'Each color has a dark counterpart.',
        code: '<div class="rounded-xl bg-white p-6 text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-700">\n  Looks great in both themes.\n</div>',
      },
    ],
    preview: {
      instructions: 'Choose the surface palette to compare light and dark styles.',
      template:
        '<div class="{{surface}} rounded-xl p-6 ring-1"><h3 class="font-semibold">Theme-aware card</h3><p class="mt-1 opacity-80">Readable in every theme.</p></div>',
      controls: [
        {
          id: 'surface',
          label: 'Surface',
          options: [
            'bg-white text-slate-900 ring-slate-200',
            'bg-slate-900 text-white ring-slate-700',
            'bg-slate-800 text-slate-100 ring-slate-600',
          ],
          defaultValue: 'bg-white text-slate-900 ring-slate-200',
        },
      ],
    },
    quiz: quiz('dark-mode', 'Dark mode', [
      [
        'Which variant targets dark mode?',
        ['night:', 'dark:', 'theme-dark:', 'dm:'],
        1,
        'Use dark: to apply utilities in dark mode.',
      ],
      [
        'What does dark mode follow by default?',
        ['A dark class', 'prefers-color-scheme', 'Time of day', 'A cookie'],
        1,
        'By default the dark variant uses the prefers-color-scheme media query.',
      ],
      [
        'How do you enable class-based toggling in v4?',
        ['darkMode: "class"', '@custom-variant dark (...)', '@dark class;', 'It is impossible'],
        1,
        'In v4 you redefine the dark variant with @custom-variant.',
      ],
    ]),
    summary: [
      'dark: applies utilities in dark mode.',
      'Redefine the variant with @custom-variant for manual toggles.',
      'Persist the user choice and respect the system preference.',
    ],
  },
  {
    id: 'hover-states',
    pathId: 'intermediate',
    order: 5,
    title: 'Hover, Focus & Other States',
    description: 'Interactive states, group/peer modifiers and transitions.',
    durationMinutes: 12,
    tags: ['states', 'interaction'],
    theory: [
      {
        type: 'paragraph',
        text: 'State variants include hover:, focus:, focus-visible:, active:, disabled:, first:, last:, odd: and more.',
      },
      {
        type: 'paragraph',
        text: 'Style children based on a parent state with group (group-hover:) and siblings with peer (peer-checked:, peer-invalid:).',
      },
      {
        type: 'callout',
        tone: 'tip',
        text: 'Use focus-visible: rather than focus: for outlines so mouse users do not see rings on click, while keyboard users always do.',
      },
    ],
    examples: [
      {
        title: 'Group hover card',
        description: 'The arrow moves when the whole card is hovered.',
        code: '<a href="#" class="group block rounded-lg p-4 ring-1 ring-slate-200 hover:bg-slate-50">\n  <span class="font-semibold">Read the docs</span>\n  <span class="inline-block transition group-hover:translate-x-1">→</span>\n</a>',
      },
    ],
    preview: {
      instructions: 'Choose a hover effect, then hover the button.',
      template:
        '<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition duration-200 {{effect}}">Hover me</button>',
      controls: [
        {
          id: 'effect',
          label: 'Hover effect',
          options: [
            'hover:bg-sky-800',
            'hover:scale-110',
            'hover:-translate-y-1 hover:shadow-lg',
            'hover:opacity-70',
          ],
          defaultValue: 'hover:bg-sky-800',
        },
      ],
    },
    quiz: quiz('hover-states', 'Interactive states', [
      [
        'Which variant shows focus rings for keyboard users only?',
        ['focus:', 'focus-visible:', 'focus-within:', 'keyboard:'],
        1,
        'focus-visible: matches when the browser decides focus should be visible (keyboard).',
      ],
      [
        'How do you style a child when its parent is hovered?',
        ['parent-hover:', 'group + group-hover:', 'peer-hover:', 'child-hover:'],
        1,
        'Mark the parent with group and use group-hover: on children.',
      ],
      [
        'Which utility animates property changes smoothly?',
        ['animate', 'transition', 'smooth', 'ease'],
        1,
        'transition enables CSS transitions for common properties.',
      ],
    ]),
    summary: [
      'State variants style interaction: hover:, focus-visible:, active:, disabled:.',
      'group and peer style elements based on related elements.',
      'Pair states with transition for smooth feedback.',
    ],
  },
];
