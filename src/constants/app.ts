export const STORAGE_KEYS = {
  auth: 'ta-auth',
  users: 'ta-users',
  theme: 'ta-theme',
  progress: 'ta-progress',
  learningPath: 'ta-learning-path',
  snippets: 'ta-snippets',
  preferences: 'ta-preferences',
} as const;

export const APP_NAME = 'Tailwind Academy';

/** Tailwind v4 browser runtime used inside sandboxed preview iframes for user-authored code. */
export const TAILWIND_BROWSER_CDN = 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4';
