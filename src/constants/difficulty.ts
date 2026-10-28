import type { Difficulty } from '@/types';

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  expert: 'Expert',
};

export const DIFFICULTY_ORDER: Difficulty[] = ['beginner', 'intermediate', 'advanced', 'expert'];

/** Badge styles per difficulty — literal strings so Tailwind can detect them. */
export const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  beginner: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  intermediate: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  advanced: 'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300',
  expert: 'bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300',
};

export const DIFFICULTY_GRADIENTS: Record<Difficulty, string> = {
  beginner: 'from-emerald-500 to-teal-500',
  intermediate: 'from-sky-500 to-indigo-500',
  advanced: 'from-violet-500 to-fuchsia-500',
  expert: 'from-amber-500 to-rose-500',
};
