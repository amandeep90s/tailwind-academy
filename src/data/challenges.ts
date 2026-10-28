import type { Challenge } from '@/types';

export const challenges: Challenge[] = [
  {
    id: 'centered-badge',
    title: 'Center a badge',
    difficulty: 'beginner',
    summary: 'Use flexbox to center a pill badge inside a box.',
    instructions: [
      'Make the outer container a flex container.',
      'Center the badge horizontally and vertically.',
      'Give the badge rounded-full corners and some horizontal padding.',
      'Use the text “New”.',
    ],
    targetHtml:
      '<div class="flex h-40 items-center justify-center rounded-lg bg-slate-100">\n  <span class="rounded-full bg-sky-600 px-4 py-1 text-sm font-semibold text-white">New</span>\n</div>',
    starterCode:
      '<div class="h-40 rounded-lg bg-slate-100">\n  <span class="bg-sky-600 text-white">Badge</span>\n</div>',
    rules: [
      { kind: 'class', anyOf: ['flex', 'grid'], message: 'Container uses flex (or grid)' },
      {
        kind: 'class',
        anyOf: ['items-center', 'place-items-center'],
        message: 'Items are vertically centered',
      },
      {
        kind: 'class',
        anyOf: ['justify-center', 'place-items-center'],
        message: 'Items are horizontally centered',
      },
      {
        kind: 'class',
        selector: 'span',
        anyOf: ['rounded-full'],
        message: 'Badge is pill-shaped (rounded-full)',
      },
      {
        kind: 'class',
        selector: 'span',
        anyOf: ['px-2', 'px-3', 'px-4', 'px-5', 'px-6'],
        message: 'Badge has horizontal padding',
      },
      { kind: 'text', includes: 'New', message: 'Badge reads “New”' },
    ],
    xp: 100,
    estimatedMinutes: 5,
  },
  {
    id: 'profile-avatar',
    title: 'Avatar with name',
    difficulty: 'beginner',
    summary: 'Align an avatar circle next to a name and role.',
    instructions: [
      'Lay out avatar and text side by side with flex and a gap.',
      'Make the avatar a 48px circle (h-12 w-12 rounded-full).',
      'Make the name bold.',
    ],
    targetHtml:
      '<div class="flex items-center gap-4">\n  <div class="h-12 w-12 rounded-full bg-indigo-500"></div>\n  <div>\n    <p class="font-semibold">Ada Lovelace</p>\n    <p class="text-sm text-slate-500">Engineer</p>\n  </div>\n</div>',
    starterCode:
      '<div>\n  <div class="bg-indigo-500"></div>\n  <div>\n    <p>Ada Lovelace</p>\n    <p>Engineer</p>\n  </div>\n</div>',
    rules: [
      { kind: 'class', anyOf: ['flex'], message: 'Uses a flex container' },
      {
        kind: 'class',
        anyOf: ['gap-2', 'gap-3', 'gap-4', 'gap-5', 'gap-6'],
        message: 'Has a gap between avatar and text',
      },
      { kind: 'class', anyOf: ['rounded-full'], message: 'Avatar is circular' },
      { kind: 'class', anyOf: ['h-12', 'size-12'], message: 'Avatar is 48px tall' },
      {
        kind: 'class',
        selector: 'p',
        anyOf: ['font-semibold', 'font-bold'],
        message: 'Name is bold',
      },
    ],
    xp: 100,
    estimatedMinutes: 5,
  },
  {
    id: 'responsive-pricing-card',
    title: 'Responsive pricing card',
    difficulty: 'intermediate',
    summary: 'Build a pricing card with a feature list and a call-to-action.',
    instructions: [
      'Wrap the card in a container with padding, rounded corners and a shadow.',
      'Show a plan name, a large price and a feature list (ul with 3+ items).',
      'Add a full-width button.',
      'Make the card full width on mobile and max-w-sm from the sm breakpoint.',
    ],
    targetHtml:
      '<div class="w-full rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200 sm:max-w-sm">\n  <h3 class="text-lg font-semibold text-slate-900">Pro</h3>\n  <p class="mt-4 text-4xl font-bold text-slate-900">$29<span class="text-base font-medium text-slate-500">/mo</span></p>\n  <ul class="mt-6 space-y-2 text-slate-600">\n    <li>✓ Unlimited projects</li>\n    <li>✓ Priority support</li>\n    <li>✓ Advanced analytics</li>\n  </ul>\n  <button class="mt-8 w-full rounded-lg bg-sky-600 py-2.5 font-semibold text-white hover:bg-sky-700">Get started</button>\n</div>',
    starterCode:
      '<div>\n  <h3>Pro</h3>\n  <p>$29/mo</p>\n  <ul>\n    <li>Unlimited projects</li>\n  </ul>\n  <button>Get started</button>\n</div>',
    rules: [
      {
        kind: 'class',
        anyOf: ['rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-3xl'],
        message: 'Card has rounded corners',
      },
      {
        kind: 'class',
        anyOf: ['shadow', 'shadow-md', 'shadow-lg', 'shadow-xl', 'shadow-2xl'],
        message: 'Card has a shadow',
      },
      {
        kind: 'class',
        anyOf: ['text-3xl', 'text-4xl', 'text-5xl'],
        message: 'Price is displayed large',
      },
      { kind: 'element', selector: 'ul li', min: 3, message: 'Feature list has at least 3 items' },
      { kind: 'class', selector: 'button', anyOf: ['w-full'], message: 'Button is full width' },
      {
        kind: 'class',
        anyOf: ['sm:max-w-sm', 'sm:max-w-md', 'md:max-w-sm', 'md:max-w-md'],
        message: 'Card width is constrained responsively',
      },
    ],
    xp: 150,
    estimatedMinutes: 12,
  },
  {
    id: 'feature-grid',
    title: 'Responsive feature grid',
    difficulty: 'intermediate',
    summary: 'Create a feature section that goes from 1 to 3 columns.',
    instructions: [
      'Use a grid with 1 column on mobile.',
      'Switch to 3 columns at md.',
      'Include at least 3 feature cards with a heading each.',
      'Use gap utilities for spacing.',
    ],
    targetHtml:
      '<section class="grid grid-cols-1 gap-6 md:grid-cols-3">\n  <div class="rounded-xl bg-slate-50 p-6"><h3 class="font-semibold">Fast</h3><p class="mt-2 text-sm text-slate-600">Built for speed.</p></div>\n  <div class="rounded-xl bg-slate-50 p-6"><h3 class="font-semibold">Secure</h3><p class="mt-2 text-sm text-slate-600">Safe by default.</p></div>\n  <div class="rounded-xl bg-slate-50 p-6"><h3 class="font-semibold">Scalable</h3><p class="mt-2 text-sm text-slate-600">Grows with you.</p></div>\n</section>',
    starterCode: '<section>\n  <div><h3>Fast</h3></div>\n</section>',
    rules: [
      { kind: 'class', anyOf: ['grid'], message: 'Uses a grid' },
      {
        kind: 'class',
        anyOf: ['md:grid-cols-3', 'lg:grid-cols-3'],
        message: 'Switches to 3 columns at a breakpoint',
      },
      { kind: 'class', anyOf: ['gap-4', 'gap-6', 'gap-8'], message: 'Uses gap for spacing' },
      { kind: 'element', selector: 'h3', min: 3, message: 'Has at least 3 feature headings' },
    ],
    xp: 150,
    estimatedMinutes: 10,
  },
  {
    id: 'dark-mode-card',
    title: 'Dark-mode ready card',
    difficulty: 'advanced',
    summary: 'Build a card that adapts to dark mode and has accessible focus states.',
    instructions: [
      'Give the card light and dark backgrounds (dark:bg-*).',
      'Give the text a dark-mode color (dark:text-*).',
      'Add a link with a visible keyboard focus style (focus-visible:*).',
      'Add a hover transition to the card.',
    ],
    targetHtml:
      '<article class="rounded-xl bg-white p-6 text-slate-900 shadow transition hover:shadow-lg dark:bg-slate-900 dark:text-white">\n  <h3 class="font-semibold">Release 4.0</h3>\n  <p class="mt-2 text-slate-600 dark:text-slate-300">Faster builds, CSS-first config.</p>\n  <a href="#" class="mt-4 inline-block font-medium text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-sky-300">Read more</a>\n</article>',
    starterCode:
      '<article class="rounded-xl p-6">\n  <h3>Release 4.0</h3>\n  <p>Faster builds, CSS-first config.</p>\n  <a href="#">Read more</a>\n</article>',
    rules: [
      {
        kind: 'class',
        anyOf: [
          'dark:bg-slate-800',
          'dark:bg-slate-900',
          'dark:bg-slate-950',
          'dark:bg-gray-900',
          'dark:bg-zinc-900',
        ],
        message: 'Card has a dark background',
      },
      {
        kind: 'class',
        anyOf: [
          'dark:text-white',
          'dark:text-slate-100',
          'dark:text-slate-200',
          'dark:text-slate-300',
        ],
        message: 'Text adapts in dark mode',
      },
      {
        kind: 'class',
        selector: 'a',
        anyOf: ['focus-visible:outline-2', 'focus-visible:ring-2', 'focus-visible:outline'],
        message: 'Link has a visible focus style',
      },
      {
        kind: 'class',
        anyOf: ['transition', 'transition-shadow', 'transition-all'],
        message: 'Card has a transition',
      },
      {
        kind: 'class',
        anyOf: ['hover:shadow-lg', 'hover:shadow-xl', 'hover:-translate-y-1', 'hover:scale-105'],
        message: 'Card has a hover effect',
      },
    ],
    xp: 200,
    estimatedMinutes: 15,
  },
  {
    id: 'sidebar-layout',
    title: 'App shell with sidebar',
    difficulty: 'advanced',
    summary: 'Create a responsive app shell: hidden sidebar on mobile, visible from lg.',
    instructions: [
      'Create an aside that is hidden on mobile and visible at lg.',
      'Place a main region next to it that grows to fill space.',
      'Use semantic aside, nav and main elements.',
    ],
    targetHtml:
      '<div class="flex min-h-64">\n  <aside class="hidden w-56 bg-slate-900 p-4 text-white lg:block">\n    <nav class="space-y-2"><a href="#" class="block">Dashboard</a><a href="#" class="block">Settings</a></nav>\n  </aside>\n  <main class="flex-1 bg-slate-50 p-6">Main content</main>\n</div>',
    starterCode:
      '<div>\n  <aside>\n    <a href="#">Dashboard</a>\n  </aside>\n  <div>Main content</div>\n</div>',
    rules: [
      { kind: 'element', selector: 'aside', message: 'Uses an <aside> element' },
      { kind: 'element', selector: 'nav', message: 'Uses a <nav> element' },
      { kind: 'element', selector: 'main', message: 'Uses a <main> element' },
      {
        kind: 'class',
        selector: 'aside',
        anyOf: ['hidden'],
        message: 'Sidebar is hidden on mobile',
      },
      {
        kind: 'class',
        selector: 'aside',
        anyOf: ['lg:block', 'lg:flex', 'md:block', 'md:flex'],
        message: 'Sidebar appears at a larger breakpoint',
      },
      {
        kind: 'class',
        selector: 'main',
        anyOf: ['flex-1', 'grow'],
        message: 'Main grows to fill space',
      },
    ],
    xp: 200,
    estimatedMinutes: 15,
  },
  {
    id: 'stats-dashboard',
    title: 'KPI dashboard row',
    difficulty: 'expert',
    summary: 'Build an accessible, responsive KPI section with semantic markup.',
    instructions: [
      'Use a description list (dl) with at least 4 stats (dt/dd pairs).',
      'Layout: 1 column → 2 at sm → 4 at lg.',
      'Each stat card needs a border or ring and rounded corners.',
      'Add tabular-nums to the numbers for aligned digits.',
    ],
    targetHtml:
      '<dl class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">\n  <div class="rounded-xl p-4 ring-1 ring-slate-200"><dt class="text-sm text-slate-500">Revenue</dt><dd class="text-2xl font-semibold tabular-nums">$48k</dd></div>\n  <div class="rounded-xl p-4 ring-1 ring-slate-200"><dt class="text-sm text-slate-500">Users</dt><dd class="text-2xl font-semibold tabular-nums">2,140</dd></div>\n  <div class="rounded-xl p-4 ring-1 ring-slate-200"><dt class="text-sm text-slate-500">Churn</dt><dd class="text-2xl font-semibold tabular-nums">1.2%</dd></div>\n  <div class="rounded-xl p-4 ring-1 ring-slate-200"><dt class="text-sm text-slate-500">NPS</dt><dd class="text-2xl font-semibold tabular-nums">62</dd></div>\n</dl>',
    starterCode: '<div>\n  <div>Revenue $48k</div>\n</div>',
    rules: [
      { kind: 'element', selector: 'dl dt', min: 4, message: 'Has at least 4 <dt> labels' },
      { kind: 'element', selector: 'dl dd', min: 4, message: 'Has at least 4 <dd> values' },
      { kind: 'class', anyOf: ['sm:grid-cols-2'], message: '2 columns at sm' },
      { kind: 'class', anyOf: ['lg:grid-cols-4'], message: '4 columns at lg' },
      { kind: 'class', anyOf: ['ring-1', 'border'], message: 'Cards have a border or ring' },
      {
        kind: 'class',
        selector: 'dd',
        anyOf: ['tabular-nums'],
        message: 'Numbers use tabular-nums',
      },
    ],
    xp: 300,
    estimatedMinutes: 20,
  },
  {
    id: 'accessible-form',
    title: 'Accessible sign-up form',
    difficulty: 'expert',
    summary: 'Build a sign-up form with labels, focus states and an error message.',
    instructions: [
      'Every input needs an associated <label>.',
      'Inputs need visible focus styles (focus:ring-* or focus-visible:*).',
      'Show an error message styled in red with role="alert".',
      'The submit button should be full width on mobile and auto from sm.',
    ],
    targetHtml:
      '<form class="max-w-sm space-y-4">\n  <div>\n    <label for="email" class="block text-sm font-medium">Email</label>\n    <input id="email" type="email" class="mt-1 w-full rounded-md border border-red-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" />\n    <p role="alert" class="mt-1 text-sm text-red-600">Enter a valid email.</p>\n  </div>\n  <div>\n    <label for="password" class="block text-sm font-medium">Password</label>\n    <input id="password" type="password" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500" />\n  </div>\n  <button class="w-full rounded-md bg-sky-600 px-4 py-2 font-semibold text-white sm:w-auto">Create account</button>\n</form>',
    starterCode:
      '<form>\n  <input type="email" placeholder="Email" />\n  <input type="password" placeholder="Password" />\n  <button>Create account</button>\n</form>',
    rules: [
      {
        kind: 'element',
        selector: 'label[for]',
        min: 2,
        message: 'Two labels associated via for=""',
      },
      {
        kind: 'element',
        selector: 'input[id]',
        min: 2,
        message: 'Inputs have ids matching their labels',
      },
      {
        kind: 'class',
        selector: 'input',
        anyOf: [
          'focus:ring-2',
          'focus-visible:ring-2',
          'focus:outline-2',
          'focus-visible:outline-2',
        ],
        message: 'Inputs have visible focus styles',
      },
      { kind: 'element', selector: '[role="alert"]', message: 'Error message uses role="alert"' },
      {
        kind: 'class',
        anyOf: ['text-red-600', 'text-red-700', 'text-red-500'],
        message: 'Error message is red',
      },
      {
        kind: 'class',
        selector: 'button',
        anyOf: ['sm:w-auto'],
        message: 'Button is auto width from sm',
      },
    ],
    xp: 300,
    estimatedMinutes: 20,
  },
];
