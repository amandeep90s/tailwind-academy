import type { LearningPath } from '@/types';

/**
 * Lightweight curriculum outline (no lesson bodies) so stores and navigation can
 * reference path structure without pulling all lesson content into the main bundle.
 * A unit test guarantees these ids stay in sync with the lesson files.
 */
export const learningPaths: LearningPath[] = [
  {
    id: 'beginner',
    title: 'Beginner',
    description: 'Core concepts: utilities, colors, spacing and typography.',
    lessonIds: [
      'what-is-tailwind',
      'installation',
      'utility-classes',
      'colors',
      'spacing',
      'typography',
    ],
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    description: 'Layouts with flex and grid, responsive design, dark mode and states.',
    lessonIds: ['flexbox', 'grid', 'responsive-design', 'dark-mode', 'hover-states'],
  },
  {
    id: 'advanced',
    title: 'Advanced',
    description: 'Custom themes, plugins, design systems and performance.',
    lessonIds: ['custom-themes', 'plugins', 'design-systems', 'performance'],
  },
  {
    id: 'expert',
    title: 'Expert',
    description: 'Architecture, enterprise design systems and component libraries.',
    lessonIds: ['scalable-architecture', 'enterprise-design-systems', 'component-libraries'],
  },
];
