# Tailwind Academy

An interactive learning platform that teaches Tailwind CSS from fundamentals to enterprise design systems through lessons, visual labs, a live playground, coding challenges, guided projects, quizzes and gamified progress tracking.

Built with **React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · React Router · Zustand · TanStack Query · React Hook Form + Zod · Monaco · Motion · Recharts · Radix/shadcn-style UI · Lucide**.

## Quick start

```bash
npm install
npm run dev            # http://localhost:5173
```

Log in with the **demo account** (`demo@tailwind.academy` / `Tailwind123`), using the "Use demo account" button on the login page, or register a new local account.

> The live preview iframes load the Tailwind browser build from a CDN, so they need network access. Everything else works offline.

## Scripts

| Script                                      | Purpose                                                               |
| ------------------------------------------- | --------------------------------------------------------------------- |
| `npm run dev`                               | Vite dev server with HMR                                              |
| `npm run build`                             | Type-check (`tsc -b`) and production build                            |
| `npm run preview`                           | Serve the production build                                            |
| `npm run typecheck`                         | TypeScript project references, no emit                                |
| `npm run lint` / `format`                   | ESLint (flat config) / Prettier (with Tailwind class sorting)         |
| `npm test` / `test:watch` / `test:coverage` | Vitest + React Testing Library (jsdom)                                |
| `npm run test:e2e`                          | Playwright (desktop Chrome + Pixel 7 projects) against `vite preview` |
| `npm run mock:db`                           | Generate `mock/db.json` from the typed curriculum in `src/data`       |
| `npm run mock:api`                          | Generate the DB and serve it with json-server on `:4000`              |

Husky runs `lint-staged` (ESLint + Prettier on staged files) before each commit.

> **Behind a corporate proxy?** If `npx playwright install` fails with a TLS error, reuse an installed browser: `PW_CHANNEL=msedge npm run test:e2e` (or `chrome`).

## Features

| Module              | Route(s)                                | Highlights                                                                                |
| ------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------- |
| Authentication      | `/login` `/register` `/forgot-password` | RHF + Zod validation, accessible errors, mock auth with SHA-256 hashed passwords          |
| Dashboard           | `/dashboard`                            | XP, level, streak, daily goal, recent & recommended lessons, achievements, activity chart |
| Learning paths      | `/lessons`, `/lessons/:id`              | 4 tracks / 18 lessons, each with Theory · Examples · Try it · Quiz · Summary              |
| Playground          | `/playground`                           | Monaco editor + sandboxed live preview, reset, copy, saved snippets                       |
| Visual labs         | `/labs`                                 | Spacing, Flexbox, Grid, Typography, Colors, Effects – instant preview + generated classes |
| Utility explorer    | `/utilities`                            | Debounced search & category filters, description, CSS, example, preview                   |
| Code challenges     | `/challenges`, `/challenges/:id`        | 4 difficulty levels, target design, starter template, rule-based validation and scoring   |
| Project library     | `/projects`, `/projects/:id`            | 7 guided projects with requirements, design assets, steps and completion tracking         |
| Quizzes             | `/quizzes`                              | Multiple choice, instant feedback, explanations, scoring and XP                           |
| Progress            | `/progress`                             | Progress bars, charts, statistics, achievement grid                                       |
| Component library   | `/components`                           | Searchable examples with preview, source, copy and live customisation options             |
| Profile / Settings  | `/profile`, `/settings`                 | Profile form, theme (light/dark/system), daily goal, editor font size, reduced motion     |
| AI assistant (mock) | Topbar "Ask AI"                         | Streaming-style answers from a keyword knowledge base; swap in a real LLM via `aiService` |

## Architecture

```
src/
├── app/            # App shell: providers (QueryClient, MotionConfig, theme sync), App root
├── assets/
├── components/
│   ├── ui/         # Design-system primitives (Button, Card, Dialog, Tabs, Progress, Form field…)
│   ├── layout/     # AppLayout, Sidebar, Topbar, SkipLink, RouteFocus, ThemeToggle
│   ├── lessons/    # ContentRenderer, InteractivePreview, LessonCard
│   ├── playground/ # CodeEditor (lazy Monaco), LivePreview (sandboxed iframe)
│   └── charts/     # Recharts wrappers with screen-reader summaries
├── features/       # Vertical slices: one folder per product module (pages + feature components)
├── routes/         # Router (lazy routes), guards (ProtectedRoute / GuestRoute)
├── hooks/          # useContent (React Query), useTheme, useDebouncedValue, useCopyToClipboard…
├── services/       # httpClient, repository factory (mock ⇄ REST), auth/content/ai services
├── store/          # Zustand stores (auth, theme, progress, learning path, preferences, snippets, toasts)
├── types/          # Domain model (single source of truth)
├── utils/          # Pure, unit-tested logic (gamification, validator, dates, templates…)
├── constants/      # App config & storage keys, routes/navigation, XP rules, difficulty metadata
├── data/           # Typed curriculum content (lessons, challenges, projects, utilities, components)
├── pages/          # Landing, NotFound, RouteError
└── tests/          # Vitest setup, test utils, unit + component tests
e2e/                # Playwright specs
scripts/            # generate-db.ts (curriculum → json-server)
docs/               # Best practices & architecture notes
```

### Layers and data flow

```
UI (features/*, components/*)
   │  hooks: useLessons(), useChallenge(id)…        ← TanStack Query (cache, loading, error)
   ▼
services/* (contentService, authService, aiService)  ← business-facing API
   ▼
repository.ts → mock data (default)  |  httpClient → REST API (VITE_API_URL)
```

- **Server state** (curriculum content) lives in **TanStack Query**. Components never import `src/data` directly for content they render through pages; they use hooks so switching to a real API needs no UI change.
- **Client state** lives in **Zustand** stores persisted to `localStorage` (versioned keys in `constants/app.ts`).
  - `authStore` – session user/token.
  - `themeStore` – `light | dark | system`; resolved theme applied to `<html>` (an inline script in `index.html` prevents a flash of the wrong theme).
  - `progressStore` – the gamification engine. Progress is stored **per user id**; every action goes through `applyActivity()` which updates XP, minutes, streak and unlocks achievements in one place.
  - `learningPathStore`, `preferencesStore`, `snippetStore`, `toastStore`.
- **Pure logic** (levels, streaks, scoring, challenge validation, recommendations) lives in `utils/` with no React imports, making it trivially testable.

### Switching to a real backend

The repository factory returns the in-memory implementation unless `VITE_API_URL` is set:

```bash
npm run mock:api                                # json-server on http://localhost:4000
VITE_API_URL=http://localhost:4000 npm run dev  # app now fetches /lessons, /challenges…
```

To move to **Node.js + PostgreSQL**, implement the same REST contract (`GET /lessons`, `GET /lessons/:id`, `/paths`, `/challenges`, `/projects`, `/components`) and replace `authService` with real endpoints (issue httpOnly cookies, hash with Argon2/bcrypt server-side). Progress can be synced by adding a `progressService` and calling it from the store actions; the domain types in `src/types` already describe the payloads.

## Testing

- **Unit** (`src/tests/unit`): gamification maths, streak rules, challenge validator (every starter template must fail and every reference solution must pass), curriculum integrity, stores, services.
- **Component**: Button, Quiz flow, Login validation + demo login, protected routes, Utility Explorer search, Lesson detail.
- **E2E** (`e2e/`): auth redirect round-trip, logout, lesson completion + quiz, playground sandbox, utility search, theme persistence & system theme, mobile drawer, skip link and route focus management.

## Further reading

See [docs/best-practices.md](./docs/best-practices.md) for the engineering standards (accessibility, performance, security, state, testing, content authoring) followed in this codebase.
