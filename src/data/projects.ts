import type { DesignAssets, Project } from '@/types';

const defaultAssets = (overrides: Partial<DesignAssets> = {}): DesignAssets => ({
  palette: [
    { name: 'Primary', className: 'bg-sky-600', hex: '#0284c7' },
    { name: 'Surface', className: 'bg-white', hex: '#ffffff' },
    { name: 'Ink', className: 'bg-slate-900', hex: '#0f172a' },
    { name: 'Muted', className: 'bg-slate-500', hex: '#64748b' },
  ],
  typography: [
    'Headings: text-2xl–text-4xl font-bold tracking-tight',
    'Body: text-base/7 text-slate-600',
  ],
  icons: ['lucide: check', 'lucide: arrow-right'],
  ...overrides,
});

export const projects: Project[] = [
  {
    id: 'profile-card',
    title: 'Profile Card',
    difficulty: 'beginner',
    description: 'A polished profile card with avatar, bio and social actions.',
    requirements: [
      'Centered avatar with ring',
      'Name, role and short bio',
      'Two action buttons',
      'Works on mobile and desktop',
    ],
    assets: defaultAssets(),
    steps: [
      {
        id: 'container',
        title: 'Card container',
        description: 'Create a max-w-sm card with padding, rounded-2xl and a shadow.',
        hint: 'max-w-sm rounded-2xl bg-white p-8 shadow-lg',
      },
      {
        id: 'avatar',
        title: 'Avatar',
        description: 'Add a circular avatar with a ring offset.',
        hint: 'mx-auto h-24 w-24 rounded-full ring-4 ring-sky-100',
      },
      {
        id: 'text',
        title: 'Typography',
        description: 'Center the name (text-xl font-semibold), role and bio.',
      },
      {
        id: 'actions',
        title: 'Actions',
        description: 'Add primary and secondary buttons side by side using flex gap-3.',
      },
    ],
    previewHtml:
      '<div class="mx-auto max-w-sm rounded-2xl bg-white p-8 text-center shadow-lg ring-1 ring-slate-200"><div class="mx-auto h-24 w-24 rounded-full bg-linear-to-br from-sky-400 to-indigo-500 ring-4 ring-sky-100"></div><h3 class="mt-4 text-xl font-semibold text-slate-900">Jordan Lee</h3><p class="text-sm text-sky-700">Product Designer</p><p class="mt-3 text-sm text-slate-600">Designing calm, accessible interfaces.</p><div class="mt-6 flex justify-center gap-3"><button class="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white">Follow</button><button class="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-300">Message</button></div></div>',
    xp: 150,
  },
  {
    id: 'blog-layout',
    title: 'Blog Layout',
    difficulty: 'beginner',
    description: 'A readable article layout with header, meta and content.',
    requirements: [
      'Max readable width (max-w-prose)',
      'Article meta row',
      'Comfortable line height',
      'Responsive cover image',
    ],
    assets: defaultAssets({
      typography: ['Title: text-4xl font-extrabold tracking-tight text-balance', 'Body: text-lg/8'],
    }),
    steps: [
      {
        id: 'container',
        title: 'Article container',
        description: 'Center the article with mx-auto max-w-prose px-4.',
      },
      {
        id: 'header',
        title: 'Header',
        description: 'Add category, title and meta row (author • date).',
      },
      { id: 'cover', title: 'Cover', description: 'Add an aspect-video cover with rounded-xl.' },
      {
        id: 'body',
        title: 'Body copy',
        description: 'Use text-lg/8 and space-y-6 for paragraphs.',
      },
    ],
    previewHtml:
      '<article class="mx-auto max-w-prose px-4"><p class="text-sm font-semibold uppercase tracking-wide text-sky-700">Engineering</p><h1 class="mt-2 text-4xl font-extrabold tracking-tight text-balance text-slate-900">Shipping a design system in 30 days</h1><p class="mt-3 text-sm text-slate-500">Sam Rivera • 6 min read</p><div class="mt-6 aspect-video rounded-xl bg-linear-to-br from-slate-200 to-slate-300"></div><div class="mt-6 space-y-6 text-lg/8 text-slate-700"><p>Design systems succeed when they are adopted.</p></div></article>',
    xp: 150,
  },
  {
    id: 'pricing-section',
    title: 'Pricing Section',
    difficulty: 'intermediate',
    description: 'Three-tier pricing with a highlighted plan.',
    requirements: [
      '3 plans in a responsive grid',
      'Highlighted “Popular” plan',
      'Feature lists with check icons',
      'Accessible CTA buttons',
    ],
    assets: defaultAssets({ icons: ['lucide: check', 'lucide: sparkles'] }),
    steps: [
      { id: 'grid', title: 'Plan grid', description: 'Create grid gap-6 md:grid-cols-3.' },
      {
        id: 'card',
        title: 'Plan card',
        description: 'Build one card with name, price and feature list.',
      },
      {
        id: 'highlight',
        title: 'Highlight',
        description: 'Emphasise the middle plan with ring-2 ring-sky-600 and a badge.',
      },
      {
        id: 'cta',
        title: 'Call to action',
        description: 'Add full-width buttons with hover and focus-visible styles.',
      },
    ],
    previewHtml:
      '<div class="grid gap-4 md:grid-cols-3"><div class="rounded-2xl p-6 ring-1 ring-slate-200"><h3 class="font-semibold">Starter</h3><p class="mt-2 text-3xl font-bold">$0</p></div><div class="relative rounded-2xl p-6 ring-2 ring-sky-600"><span class="absolute -top-3 left-6 rounded-full bg-sky-600 px-2 py-0.5 text-xs font-semibold text-white">Popular</span><h3 class="font-semibold">Pro</h3><p class="mt-2 text-3xl font-bold">$29</p></div><div class="rounded-2xl p-6 ring-1 ring-slate-200"><h3 class="font-semibold">Team</h3><p class="mt-2 text-3xl font-bold">$99</p></div></div>',
    xp: 200,
  },
  {
    id: 'landing-page',
    title: 'Landing Page',
    difficulty: 'intermediate',
    description: 'A marketing landing page with hero, features and footer.',
    requirements: [
      'Sticky responsive navbar',
      'Hero with headline and CTAs',
      'Feature grid',
      'Footer',
    ],
    assets: defaultAssets({
      palette: [
        { name: 'Brand', className: 'bg-indigo-600', hex: '#4f46e5' },
        { name: 'Accent', className: 'bg-fuchsia-500', hex: '#d946ef' },
        { name: 'Ink', className: 'bg-slate-900', hex: '#0f172a' },
        { name: 'Surface', className: 'bg-white', hex: '#ffffff' },
      ],
    }),
    steps: [
      {
        id: 'nav',
        title: 'Navbar',
        description: 'sticky top-0 with backdrop-blur and a mobile menu button.',
      },
      {
        id: 'hero',
        title: 'Hero',
        description: 'Large text-balance headline, supporting copy and two CTAs.',
      },
      { id: 'features', title: 'Features', description: 'Three-column feature grid with icons.' },
      { id: 'footer', title: 'Footer', description: 'Simple footer with links and copyright.' },
    ],
    previewHtml:
      '<div class="overflow-hidden rounded-xl ring-1 ring-slate-200"><div class="flex items-center justify-between bg-white/80 px-6 py-3"><span class="font-bold text-indigo-600">Launchly</span><span class="text-sm text-slate-600">Pricing · Docs</span></div><div class="bg-linear-to-br from-indigo-600 to-fuchsia-500 px-6 py-12 text-center text-white"><h1 class="text-3xl font-extrabold text-balance">Ship your next idea faster</h1><p class="mt-2 opacity-90">Everything you need to launch.</p></div></div>',
    xp: 250,
  },
  {
    id: 'dashboard-ui',
    title: 'Dashboard UI',
    difficulty: 'advanced',
    description: 'An analytics dashboard shell with sidebar, KPIs and table.',
    requirements: [
      'Collapsible sidebar on mobile',
      'KPI cards',
      'Data table with zebra rows',
      'Dark mode support',
    ],
    assets: defaultAssets(),
    steps: [
      {
        id: 'shell',
        title: 'App shell',
        description: 'Sidebar hidden on mobile (lg:flex) and main area flex-1.',
      },
      { id: 'kpis', title: 'KPI cards', description: 'Responsive dl grid with 4 stats.' },
      {
        id: 'table',
        title: 'Table',
        description: 'Responsive table inside overflow-x-auto with odd:bg-slate-50.',
      },
      { id: 'dark', title: 'Dark mode', description: 'Add dark: variants for surfaces and text.' },
    ],
    previewHtml:
      '<div class="flex overflow-hidden rounded-xl ring-1 ring-slate-200"><aside class="hidden w-40 bg-slate-900 p-4 text-sm text-white sm:block">Overview<br/>Reports</aside><div class="flex-1 space-y-3 bg-slate-50 p-4"><div class="grid grid-cols-2 gap-3"><div class="rounded-lg bg-white p-3 shadow-sm"><p class="text-xs text-slate-500">Revenue</p><p class="font-bold">$48k</p></div><div class="rounded-lg bg-white p-3 shadow-sm"><p class="text-xs text-slate-500">Users</p><p class="font-bold">2,140</p></div></div><div class="h-20 rounded-lg bg-white shadow-sm"></div></div></div>',
    xp: 300,
  },
  {
    id: 'ecommerce-grid',
    title: 'Ecommerce Grid',
    difficulty: 'advanced',
    description: 'A product listing with filters and hover interactions.',
    requirements: [
      'Responsive product grid (2 → 4 cols)',
      'Image hover zoom',
      'Price and rating',
      'Add-to-cart button',
    ],
    assets: defaultAssets(),
    steps: [
      { id: 'grid', title: 'Product grid', description: 'grid grid-cols-2 gap-6 lg:grid-cols-4.' },
      {
        id: 'card',
        title: 'Product card',
        description: 'Image in aspect-square with overflow-hidden rounded-xl.',
      },
      {
        id: 'hover',
        title: 'Hover zoom',
        description: 'group + group-hover:scale-105 on the image.',
      },
      {
        id: 'cart',
        title: 'Add to cart',
        description: 'Button with focus-visible ring and aria-label.',
      },
    ],
    previewHtml:
      '<div class="grid grid-cols-2 gap-4 sm:grid-cols-4"><div class="group"><div class="aspect-square overflow-hidden rounded-xl bg-amber-100"><div class="h-full w-full bg-linear-to-br from-amber-200 to-orange-300 transition group-hover:scale-105"></div></div><p class="mt-2 text-sm font-medium">Sneaker</p><p class="text-sm text-slate-500">$120</p></div><div class="group"><div class="aspect-square overflow-hidden rounded-xl bg-sky-100"><div class="h-full w-full bg-linear-to-br from-sky-200 to-indigo-300 transition group-hover:scale-105"></div></div><p class="mt-2 text-sm font-medium">Backpack</p><p class="text-sm text-slate-500">$89</p></div></div>',
    xp: 300,
  },
  {
    id: 'saas-website',
    title: 'SaaS Website',
    difficulty: 'expert',
    description: 'A complete multi-section SaaS site with theming and dark mode.',
    requirements: [
      'Design tokens via @theme',
      'Light/dark themes',
      'Hero, logos, features, pricing, FAQ, footer',
      'Lighthouse accessibility ≥ 95',
    ],
    assets: defaultAssets({
      typography: [
        'Display: text-5xl/tight font-extrabold',
        'Body: text-lg/8',
        'Eyebrow: text-sm font-semibold uppercase tracking-wide',
      ],
    }),
    steps: [
      {
        id: 'tokens',
        title: 'Design tokens',
        description: 'Declare brand colors and fonts in @theme.',
      },
      { id: 'hero', title: 'Hero + logos', description: 'Hero section with a logo cloud below.' },
      { id: 'features', title: 'Features', description: 'Alternating image/text feature rows.' },
      {
        id: 'pricing',
        title: 'Pricing + FAQ',
        description: 'Reuse your pricing section and add an accessible FAQ using <details>.',
      },
      {
        id: 'polish',
        title: 'Dark mode & a11y',
        description: 'Add dark variants and audit with Lighthouse.',
      },
    ],
    previewHtml:
      '<div class="overflow-hidden rounded-xl bg-slate-950 text-white ring-1 ring-slate-800"><div class="px-6 py-12 text-center"><p class="text-sm font-semibold tracking-wide text-sky-400 uppercase">New</p><h1 class="mt-2 text-3xl font-extrabold">The platform for modern teams</h1><div class="mt-6 flex justify-center gap-3"><span class="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950">Start free</span><span class="rounded-md px-4 py-2 text-sm ring-1 ring-slate-700">Live demo</span></div></div></div>',
    xp: 400,
  },
];
