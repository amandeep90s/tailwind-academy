import { lessons } from '@/data/lessons';
import { utilities } from '@/data/utilities';
import { delay } from './repository';

/**
 * Mock AI tutor. Answers are grounded in local lesson and utility data using keyword matching.
 * The `ask` signature mirrors a real LLM endpoint so it can be swapped for a streaming API.
 */

const FALLBACK =
  'I am a mock tutor running locally. Try asking about a utility (e.g. “justify-between”), a concept (“dark mode”, “grid”) or “how do I center a div?”.';

const INTENTS: { match: RegExp; answer: string }[] = [
  {
    match: /\bcent(er|re)\b/i,
    answer:
      'To center anything, make the parent a flex container: `flex items-center justify-center`. With grid you can use `grid place-items-center`. For horizontal centering of a block, use `mx-auto` with a width.',
  },
  {
    match: /\b(responsive|breakpoint|mobile)\b/i,
    answer:
      'Tailwind is mobile-first. Unprefixed utilities apply everywhere; `sm:`, `md:`, `lg:`, `xl:` and `2xl:` apply from that width upward. Example: `grid-cols-1 md:grid-cols-3`.',
  },
  {
    match: /\bdark\b/i,
    answer:
      'Use the `dark:` variant, e.g. `bg-white dark:bg-slate-900`. For a manual toggle, add `@custom-variant dark (&:where(.dark, .dark *));` to your CSS and toggle a `dark` class on `<html>`.',
  },
  {
    match: /\b(config|theme|token|brand)\b/i,
    answer:
      'In Tailwind v4 you customise the design system in CSS with `@theme { --color-brand-500: …; }`. That automatically generates `bg-brand-500`, `text-brand-500` and friends.',
  },
];

export const aiService = {
  async ask(question: string): Promise<string> {
    await delay(600);
    const q = question.trim();
    if (!q) return FALLBACK;

    const intent = INTENTS.find((i) => i.match.test(q));
    if (intent) return intent.answer;

    const token: string[] = q.toLowerCase().match(/[a-z0-9:/.-]+/g) ?? [];
    const utility = utilities.find((u) => token.includes(u.className));
    if (utility) {
      return `\`${utility.className}\` — ${utility.description}\n\nCSS: \`${utility.css}\`\nCategory: ${utility.category}. Search it in the Utility Explorer to see a live preview.`;
    }

    const lesson = lessons.find((l) =>
      token.some((t) => t.length > 3 && (l.title.toLowerCase().includes(t) || l.tags.includes(t))),
    );
    if (lesson) {
      return `That is covered in the “${lesson.title}” lesson. Key takeaways:\n• ${lesson.summary.join('\n• ')}`;
    }

    return FALLBACK;
  },
};
