import { TAILWIND_BROWSER_CDN } from '@/constants/app';
import type { ResolvedTheme } from '@/types';

/**
 * Builds a standalone HTML document for the sandboxed preview iframe.
 * The Tailwind browser runtime compiles classes on the fly, so arbitrary learner code renders.
 */
export function buildPreviewDocument(body: string, theme: ResolvedTheme = 'light'): string {
  return `<!doctype html>
<html lang="en" class="${theme === 'dark' ? 'dark' : ''}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<script src="${TAILWIND_BROWSER_CDN}"></script>
<style type="text/tailwindcss">@custom-variant dark (&:where(.dark, .dark *));</style>
<style>body{margin:0;font-family:Inter,ui-sans-serif,system-ui,sans-serif}</style>
</head>
<body class="${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'}">
${body}
</body>
</html>`;
}
