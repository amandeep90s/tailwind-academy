import type { ComponentExample, ComponentOption } from '@/types';

const accent: ComponentOption = {
  id: 'accent',
  label: 'Accent color',
  values: {
    Sky: 'bg-sky-600 hover:bg-sky-700 focus-visible:outline-sky-600',
    Indigo: 'bg-indigo-600 hover:bg-indigo-700 focus-visible:outline-indigo-600',
    Emerald: 'bg-emerald-600 hover:bg-emerald-700 focus-visible:outline-emerald-600',
    Rose: 'bg-rose-600 hover:bg-rose-700 focus-visible:outline-rose-600',
  },
  defaultValue: 'Sky',
};

const radius: ComponentOption = {
  id: 'radius',
  label: 'Corner radius',
  values: { None: 'rounded-none', Medium: 'rounded-md', Large: 'rounded-xl', Full: 'rounded-full' },
  defaultValue: 'Medium',
};

const cardRadius: ComponentOption = {
  id: 'radius',
  label: 'Corner radius',
  values: { Small: 'rounded-md', Large: 'rounded-xl', 'Extra large': 'rounded-3xl' },
  defaultValue: 'Large',
};

const shadow: ComponentOption = {
  id: 'shadow',
  label: 'Shadow',
  values: { None: 'shadow-none', Small: 'shadow-sm', Large: 'shadow-lg', Huge: 'shadow-2xl' },
  defaultValue: 'Large',
};

export const componentExamples: ComponentExample[] = [
  {
    id: 'button-primary',
    name: 'Primary Button',
    category: 'Buttons',
    description: 'Solid call-to-action button with hover and keyboard focus states.',
    template:
      '<button type="button" class="{{accent}} {{radius}} {{size}} font-semibold text-white shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2">\n  Get started\n</button>',
    options: [
      accent,
      radius,
      {
        id: 'size',
        label: 'Size',
        values: {
          Small: 'px-3 py-1.5 text-sm',
          Medium: 'px-4 py-2 text-sm',
          Large: 'px-6 py-3 text-base',
        },
        defaultValue: 'Medium',
      },
    ],
  },
  {
    id: 'button-group',
    name: 'Button Group',
    category: 'Buttons',
    description: 'Segmented control built from adjoining buttons.',
    template:
      '<div class="inline-flex {{radius}} shadow-sm ring-1 ring-slate-300 dark:ring-slate-600" role="group" aria-label="View">\n  <button type="button" class="px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-800">Day</button>\n  <button type="button" class="border-x border-slate-300 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-600 dark:text-white dark:hover:bg-slate-800">Week</button>\n  <button type="button" class="px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 dark:text-white dark:hover:bg-slate-800">Month</button>\n</div>',
    options: [
      {
        id: 'radius',
        label: 'Corner radius',
        values: {
          Medium: 'rounded-md overflow-hidden',
          Large: 'rounded-xl overflow-hidden',
          Full: 'rounded-full overflow-hidden',
        },
        defaultValue: 'Medium',
      },
    ],
  },
  {
    id: 'card-feature',
    name: 'Feature Card',
    category: 'Cards',
    description: 'Content card with icon, title, body and link.',
    template:
      '<article class="max-w-sm {{radius}} {{shadow}} bg-white p-6 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">\n  <div class="grid h-10 w-10 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300" aria-hidden="true">★</div>\n  <h3 class="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Lightning fast</h3>\n  <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">Utilities compile on demand so your CSS stays tiny.</p>\n  <a href="#" class="mt-4 inline-block text-sm font-semibold text-sky-700 hover:underline dark:text-sky-300">Learn more →</a>\n</article>',
    options: [cardRadius, shadow],
  },
  {
    id: 'card-stat',
    name: 'Stat Card',
    category: 'Cards',
    description: 'Metric card with trend indicator.',
    template:
      '<div class="w-64 {{radius}} {{shadow}} bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">\n  <p class="text-sm text-slate-500 dark:text-slate-400">Monthly revenue</p>\n  <p class="mt-1 text-3xl font-bold tabular-nums text-slate-900 dark:text-white">$48,290</p>\n  <p class="mt-2 text-sm font-medium {{trend}}">▲ 12.5% vs last month</p>\n</div>',
    options: [
      cardRadius,
      shadow,
      {
        id: 'trend',
        label: 'Trend',
        values: {
          Positive: 'text-emerald-700 dark:text-emerald-400',
          Negative: 'text-rose-700 dark:text-rose-400',
        },
        defaultValue: 'Positive',
      },
    ],
  },
  {
    id: 'form-input',
    name: 'Text Input',
    category: 'Forms',
    description: 'Labelled input with helper text and focus ring.',
    template:
      '<div class="w-72">\n  <label for="email-demo" class="block text-sm font-medium text-slate-900 dark:text-white">Email</label>\n  <input id="email-demo" type="email" placeholder="you@example.com" aria-describedby="email-help" class="mt-1 block w-full {{radius}} border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 {{ring}} dark:border-slate-600 dark:bg-slate-900 dark:text-white" />\n  <p id="email-help" class="mt-1 text-xs text-slate-500 dark:text-slate-400">We never share your email.</p>\n</div>',
    options: [
      {
        id: 'radius',
        label: 'Corner radius',
        values: { Small: 'rounded', Medium: 'rounded-md', Large: 'rounded-xl' },
        defaultValue: 'Medium',
      },
      {
        id: 'ring',
        label: 'Focus color',
        values: {
          Sky: 'focus:ring-sky-500',
          Indigo: 'focus:ring-indigo-500',
          Emerald: 'focus:ring-emerald-500',
        },
        defaultValue: 'Sky',
      },
    ],
  },
  {
    id: 'form-toggle',
    name: 'Toggle Switch',
    category: 'Forms',
    description: 'Accessible switch using a native checkbox and the peer modifier.',
    template:
      '<label class="inline-flex cursor-pointer items-center gap-3">\n  <input type="checkbox" role="switch" class="peer sr-only" checked />\n  <span class="relative h-6 w-11 rounded-full bg-slate-300 transition after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition {{color}} peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-600 dark:bg-slate-600"></span>\n  <span class="text-sm font-medium text-slate-900 dark:text-white">Email notifications</span>\n</label>',
    options: [
      {
        id: 'color',
        label: 'On color',
        values: {
          Sky: 'peer-checked:bg-sky-600',
          Emerald: 'peer-checked:bg-emerald-600',
          Violet: 'peer-checked:bg-violet-600',
        },
        defaultValue: 'Sky',
      },
    ],
  },
  {
    id: 'table-simple',
    name: 'Data Table',
    category: 'Tables',
    description: 'Responsive table with optional zebra striping.',
    template:
      '<div class="w-full overflow-x-auto rounded-xl ring-1 ring-slate-200 dark:ring-slate-700">\n  <table class="w-full text-left text-sm">\n    <caption class="sr-only">Team members</caption>\n    <thead class="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">\n      <tr><th scope="col" class="px-4 py-3 font-semibold">Name</th><th scope="col" class="px-4 py-3 font-semibold">Role</th><th scope="col" class="px-4 py-3 font-semibold">Status</th></tr>\n    </thead>\n    <tbody class="divide-y divide-slate-200 dark:divide-slate-700">\n      <tr class="{{rows}}"><td class="px-4 py-3">Ada Lovelace</td><td class="px-4 py-3">Engineer</td><td class="px-4 py-3"><span class="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">Active</span></td></tr>\n      <tr class="{{rows}}"><td class="px-4 py-3">Alan Turing</td><td class="px-4 py-3">Researcher</td><td class="px-4 py-3"><span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">Away</span></td></tr>\n      <tr class="{{rows}}"><td class="px-4 py-3">Grace Hopper</td><td class="px-4 py-3">Admiral</td><td class="px-4 py-3"><span class="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">Active</span></td></tr>\n    </tbody>\n  </table>\n</div>',
    options: [
      {
        id: 'rows',
        label: 'Rows',
        values: {
          Plain: 'bg-white dark:bg-slate-900',
          Zebra: 'odd:bg-white even:bg-slate-50 dark:odd:bg-slate-900 dark:even:bg-slate-800/60',
          Hover: 'bg-white hover:bg-sky-50 dark:bg-slate-900 dark:hover:bg-slate-800',
        },
        defaultValue: 'Zebra',
      },
    ],
  },
  {
    id: 'modal-confirm',
    name: 'Confirm Dialog',
    category: 'Modals',
    description:
      'Static markup for a confirmation dialog (wire behaviour with a headless primitive).',
    template:
      '<div class="relative grid place-items-center rounded-xl bg-slate-900/60 p-8">\n  <div role="dialog" aria-modal="true" aria-labelledby="dlg-title" class="w-full max-w-sm {{radius}} bg-white p-6 shadow-2xl dark:bg-slate-900">\n    <h2 id="dlg-title" class="text-lg font-semibold text-slate-900 dark:text-white">Delete project?</h2>\n    <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">This action cannot be undone.</p>\n    <div class="mt-6 flex justify-end gap-3">\n      <button type="button" class="rounded-md px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 dark:text-slate-200 dark:ring-slate-600 dark:hover:bg-slate-800">Cancel</button>\n      <button type="button" class="rounded-md px-3 py-2 text-sm font-semibold text-white {{danger}}">Delete</button>\n    </div>\n  </div>\n</div>',
    options: [
      cardRadius,
      {
        id: 'danger',
        label: 'Action color',
        values: { Danger: 'bg-rose-600 hover:bg-rose-700', Primary: 'bg-sky-600 hover:bg-sky-700' },
        defaultValue: 'Danger',
      },
    ],
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'Alerts',
    description: 'Status message with tone variants.',
    template:
      '<div role="status" class="flex w-full max-w-md gap-3 rounded-lg border p-4 {{tone}}">\n  <span aria-hidden="true">ℹ</span>\n  <div>\n    <p class="font-semibold">Heads up!</p>\n    <p class="text-sm opacity-90">Your changes have been saved as a draft.</p>\n  </div>\n</div>',
    options: [
      {
        id: 'tone',
        label: 'Tone',
        values: {
          Info: 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-200',
          Success:
            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200',
          Warning:
            'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200',
          Error:
            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200',
        },
        defaultValue: 'Info',
      },
    ],
  },
  {
    id: 'navbar',
    name: 'Navbar',
    category: 'Navigation',
    description: 'Responsive top navigation with brand and links.',
    template:
      '<nav aria-label="Main" class="flex w-full items-center justify-between {{radius}} {{surface}} px-6 py-3">\n  <a href="#" class="font-bold">Brand</a>\n  <ul class="hidden gap-6 text-sm sm:flex">\n    <li><a href="#" aria-current="page" class="font-semibold underline underline-offset-4">Home</a></li>\n    <li><a href="#" class="opacity-80 hover:opacity-100">Pricing</a></li>\n    <li><a href="#" class="opacity-80 hover:opacity-100">Docs</a></li>\n  </ul>\n  <button type="button" class="rounded-md bg-white/10 px-3 py-1.5 text-sm font-medium ring-1 ring-current/20">Sign in</button>\n</nav>',
    options: [
      {
        id: 'surface',
        label: 'Surface',
        values: {
          Dark: 'bg-slate-900 text-white',
          Light: 'bg-white text-slate-900 ring-1 ring-slate-200',
          Brand: 'bg-indigo-600 text-white',
        },
        defaultValue: 'Dark',
      },
      {
        id: 'radius',
        label: 'Corner radius',
        values: { None: 'rounded-none', Large: 'rounded-xl', Full: 'rounded-full' },
        defaultValue: 'Large',
      },
    ],
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    description: 'Underline tabs with an active indicator.',
    template:
      '<div role="tablist" aria-label="Account" class="flex gap-6 border-b border-slate-200 text-sm dark:border-slate-700">\n  <button role="tab" aria-selected="true" class="-mb-px border-b-2 pb-3 font-semibold {{active}}">Profile</button>\n  <button role="tab" aria-selected="false" class="pb-3 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Billing</button>\n  <button role="tab" aria-selected="false" class="pb-3 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Team</button>\n</div>',
    options: [
      {
        id: 'active',
        label: 'Active color',
        values: {
          Sky: 'border-sky-600 text-sky-700 dark:text-sky-300',
          Indigo: 'border-indigo-600 text-indigo-700 dark:text-indigo-300',
          Slate: 'border-slate-900 text-slate-900 dark:border-white dark:text-white',
        },
        defaultValue: 'Sky',
      },
    ],
  },
  {
    id: 'dashboard-kpis',
    name: 'KPI Overview',
    category: 'Dashboards',
    description: 'Responsive KPI grid for dashboards.',
    template:
      '<dl class="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">\n  <div class="{{radius}} bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"><dt class="text-sm text-slate-500 dark:text-slate-400">Users</dt><dd class="mt-1 text-2xl font-semibold tabular-nums {{accent}}">12,840</dd></div>\n  <div class="{{radius}} bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"><dt class="text-sm text-slate-500 dark:text-slate-400">Conversion</dt><dd class="mt-1 text-2xl font-semibold tabular-nums {{accent}}">4.6%</dd></div>\n  <div class="{{radius}} bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"><dt class="text-sm text-slate-500 dark:text-slate-400">MRR</dt><dd class="mt-1 text-2xl font-semibold tabular-nums {{accent}}">$32k</dd></div>\n</dl>',
    options: [
      cardRadius,
      {
        id: 'accent',
        label: 'Value color',
        values: {
          Default: 'text-slate-900 dark:text-white',
          Sky: 'text-sky-700 dark:text-sky-300',
          Emerald: 'text-emerald-700 dark:text-emerald-300',
        },
        defaultValue: 'Default',
      },
    ],
  },
];
