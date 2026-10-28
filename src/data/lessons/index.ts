import type { Lesson } from '@/types';
import { advancedLessons } from './advanced.ts';
import { beginnerLessons } from './beginner.ts';
import { expertLessons } from './expert.ts';
import { intermediateLessons } from './intermediate.ts';

export { learningPaths } from './paths.ts';

export const lessons: Lesson[] = [
  ...beginnerLessons,
  ...intermediateLessons,
  ...advancedLessons,
  ...expertLessons,
];
