# Engineering best practices

The standards this codebase follows, and the reasoning behind them. Use this as a checklist when adding features.

## 1. Architecture and SOLID

- **Feature slices.** Each product module lives in `src/features/<module>`. Code moves to `components/` only when two or more features share it. This keeps change localized (single responsibility) and makes it easy to delete or lazy-load whole features.
- **Dependency direction.** The direction is `features → components/hooks → services/store → utils/types`. Lower layers never import from higher ones, and `utils/` is pure TypeScript with no React.
- **Open/closed via data.** Lessons, labs, challenges, projects, utilities and component examples are typed data in `src/data`. A new lesson or challenge is a data change, not a code change. `labs.ts` drives every lab UI from one definition format.
- **Dependency inversion.** UI depends on hooks (`useLessons`), and hooks depend on the repository interface (`list` / `get`). The concrete source, mock or REST, is chosen in one place (`services/repository.ts`).
- **Single source of truth for types.** Domain types live in `src/types`. Zod schemas validate _input_ (forms); TypeScript types describe _data_.

## 2. State management

| Kind of state                   | Tool                  | Example                             |
| ------------------------------- | --------------------- | ----------------------------------- |
| Server/content data             | TanStack Query        | lessons, challenges, utility search |
| Global client state (persisted) | Zustand + `persist`   | auth, theme, progress, snippets     |
| Form state                      | React Hook Form + Zod | login, register, profile            |
| Local UI state                  | `useState`            | open dialogs, selected tab          |
| URL state                       | React Router params   | `/lessons/:id`, `/challenges/:id`   |

- Subscribe with **selectors** (`useAuthStore((s) => s.user)`) so components re-render only when their slice changes.
- Mutations of progress go through **one reducer-like function** (`applyActivity`). XP, minutes, streaks and achievements therefore can't drift out of sync.
- Persisted stores use **versioned storage keys**. Bump the version, or add a `migrate`, when the shape changes.

## 3. Accessibility (WCAG 2.2 AA)

- **Landmarks and skip link.** `SkipLink` is the first tab stop; `<main id="main-content" tabIndex={-1}>` receives focus on every route change (`RouteFocus`), and the document title updates per page (`useDocumentTitle`).
- **Keyboard.** Every interactive element is a native `button`, `a` or `input`, or a Radix primitive (Dialog, Tabs) with built-in roving focus and focus trapping. There are no click handlers on `div`s.
- **Visible focus.** Interactive elements use the shared `focus-visible:outline-*` style. Never remove an outline without replacing it.
- **Forms.**
  - `FormField` wires `id`, `aria-invalid` and `aria-describedby` to the label, hint and error automatically.
  - Server errors render in `role="alert"`.
- **Live feedback.**
  - Quiz feedback, toasts and assistant replies use `aria-live` regions.
  - Option groups use `role="radiogroup"` / `radio` with `aria-checked`.
  - Toggle filters use `aria-pressed`.
- **Charts.** Every chart has a visually hidden text summary (`figcaption`). Don't rely on colour alone; values are also printed.
- **Motion.** `MotionConfig reducedMotion` respects the OS setting and the in-app "Reduce motion" preference.
- **Contrast.** Theme tokens (`--foreground`, `--muted-foreground`, `--primary`…) are tuned for AA in both light and dark themes. Use the tokens instead of arbitrary greys.
- **Testing.** Component tests query **by role and accessible name**, so an inaccessible control fails its test.

## 4. Performance

- **Chart module compatibility.** `vite.config.ts` resolves `decimal.js-light` to its ESM build. Its UMD build detects Monaco's global AMD loader and skips its CommonJS export, breaking charts when navigating from the playground to Progress. Keep this alias for both development and production; an E2E regression covers charts with an AMD loader present.

- **Route-level code splitting.** Every page is `lazy()`-loaded in the router. Monaco is lazy-loaded only on editor pages, and the AI service is dynamically imported on first use.
- **Manual chunk groups** (`vite.config.ts`) for react, motion, charts and forms keep long-term caching effective. Recharts (~375 kB) is only downloaded by Dashboard and Progress.
- **Lightweight indexes.** `data/lessons/paths.ts` holds the path outline only, so stores and navigation don't pull in full lesson bodies. A unit test keeps it in sync with the lessons.
- **React Compiler** handles memoisation automatically; avoid hand-written `useMemo`/`useCallback` unless profiling shows a need.
- **Debounce expensive work.** Search input and the iframe preview are debounced, so typing doesn't rebuild the preview on every keystroke.
- **Caching.** Query results are cached (`staleTime`), and curriculum data is effectively static.

## 5. Security

- **Untrusted code runs in a sandbox.** Learner HTML renders in `<iframe sandbox="allow-scripts" srcdoc=…>` **without** `allow-same-origin`. The frame has an opaque origin and cannot read the app's DOM, cookies or `localStorage`.
- **Curated HTML only** is rendered inline (`StaticPreview`). Never pass user input to `dangerouslySetInnerHTML`.
- **Mock auth is a demo, not a pattern.** Passwords are SHA-256 hashed in `localStorage` only to avoid storing plain text. A real backend must use server-side Argon2/bcrypt, httpOnly secure cookies and CSRF protection.
- **Secrets.** Only `VITE_*` variables reach the browser, and they are public. Never put API keys there; proxy LLM calls through your backend.
- **Dependencies.** `npm audit` is clean. Use the `overrides` field to pin patched transitive dependencies.

## 6. Styling with Tailwind v4

- **Write complete class names.** Tailwind scans source text, so `` `p-${n}` `` is never generated. Map values to literal strings, as `labs.ts` does.
- Use the semantic **theme tokens** (`bg-background`, `text-muted-foreground`, `border`, `ring`). Dark mode then works for free through the `dark` class.
- Compose variants with `cva` and merge overrides with `cn()` (`clsx` + `tailwind-merge`). The last class wins without conflicts.
- Mobile-first: write the base styles for small screens, then layer `sm:`/`md:`/`lg:` overrides.
- Prettier with `prettier-plugin-tailwindcss` sorts classes automatically.

## 7. Testing strategy

| Layer      | Tool                      | What to test                                                    |
| ---------- | ------------------------- | --------------------------------------------------------------- |
| Pure logic | Vitest                    | Gamification, validator, scoring, dates, search, data integrity |
| Stores     | Vitest                    | Actions and derived state through `getState()`                  |
| Components | Vitest + RTL + user-event | User-visible behaviour, queried by role/label                   |
| Journeys   | Playwright                | Critical flows on desktop and mobile viewports                  |

- `renderWithProviders()` gives every component test a fresh QueryClient (retries off) and a memory router.
- Data integrity tests guard content authors. For example, every challenge's starter must fail validation and its solution must pass.
- Avoid snapshot tests of markup. Assert behaviour instead.

## 8. Content authoring

1. Add a lesson object to the right file in `src/data/lessons/` and its id to `paths.ts`. The integrity test fails if the two disagree.
2. Add a challenge to `src/data/challenges.ts` with `starterCode`, `targetHtml` and `rules`. The validator tests prove the rules are satisfiable.
3. Run `npm test` and `npm run mock:db` (to refresh the json-server data).

## 9. Code quality workflow

- TypeScript `strict`, `verbatimModuleSyntax`, `noUnused*`; ESLint flat config with typescript-eslint, react-hooks (including the React Compiler rules) and `consistent-type-imports`.
- Husky with lint-staged runs ESLint `--fix` and Prettier on staged files.
- Run before opening a PR: `npm run typecheck && npm run lint && npm test && npm run build`.
