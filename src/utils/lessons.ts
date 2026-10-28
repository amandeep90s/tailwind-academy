import { DIFFICULTY_ORDER } from '@/constants/difficulty';
import type { Difficulty, Lesson } from '@/types';

/**
 * Recommends the next incomplete lessons, prioritising the learner's active path
 * and then following the curriculum order.
 */
export function getRecommendedLessons(
  lessons: Lesson[],
  completed: Record<string, unknown>,
  activePath: Difficulty,
  limit = 3,
): Lesson[] {
  const rank = (l: Lesson) =>
    (l.pathId === activePath ? -1 : DIFFICULTY_ORDER.indexOf(l.pathId)) * 100 + l.order;
  return lessons
    .filter((l) => !completed[l.id])
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

export function pathCompletion(lessons: Lesson[], completed: Record<string, unknown>) {
  return DIFFICULTY_ORDER.map((pathId) => {
    const pathLessons = lessons.filter((l) => l.pathId === pathId);
    const done = pathLessons.filter((l) => completed[l.id]).length;
    return {
      pathId,
      done,
      total: pathLessons.length,
      percent: pathLessons.length ? Math.round((done / pathLessons.length) * 100) : 0,
    };
  });
}
