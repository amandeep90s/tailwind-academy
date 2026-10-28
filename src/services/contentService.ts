import { challenges } from '@/data/challenges';
import { componentExamples } from '@/data/components';
import { lessons, learningPaths } from '@/data/lessons';
import { projects } from '@/data/projects';
import { utilities } from '@/data/utilities';
import type {
  Challenge,
  ComponentExample,
  LearningPath,
  Lesson,
  Project,
  UtilityClass,
} from '@/types';
import { createRepository, delay } from './repository';

export const lessonRepository = createRepository<Lesson>('lessons', lessons);
export const pathRepository = createRepository<LearningPath>('paths', learningPaths);
export const challengeRepository = createRepository<Challenge>('challenges', challenges);
export const projectRepository = createRepository<Project>('projects', projects);
export const componentRepository = createRepository<ComponentExample>(
  'components',
  componentExamples,
);

/** Utilities are keyed by class name rather than id, so they get a dedicated search service. */
export const utilityService = {
  async search(query: string, category?: string): Promise<UtilityClass[]> {
    await delay(0);
    const q = query.trim().toLowerCase();
    return utilities
      .filter((u) => !category || category === 'All' || u.category === category)
      .filter(
        (u) =>
          !q ||
          u.className.toLowerCase().includes(q) ||
          u.description.toLowerCase().includes(q) ||
          u.css.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        // Exact and prefix matches first.
        const score = (u: UtilityClass) =>
          u.className === q ? 0 : u.className.startsWith(q) ? 1 : u.className.includes(q) ? 2 : 3;
        return score(a) - score(b);
      });
  },
};
