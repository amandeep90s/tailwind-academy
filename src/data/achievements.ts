import type { Achievement } from '@/types';

export const achievements: Achievement[] = [
  {
    id: 'first-lesson',
    title: 'First Lesson',
    description: 'Complete your first lesson.',
    icon: 'sparkles',
    xpReward: 25,
  },
  {
    id: 'quiz-ace',
    title: 'Quiz Ace',
    description: 'Score 100% on any quiz.',
    icon: 'brain',
    xpReward: 50,
  },
  {
    id: 'utility-master',
    title: 'Utility Master',
    description: 'Complete every Beginner lesson.',
    icon: 'target',
    xpReward: 100,
  },
  {
    id: 'grid-expert',
    title: 'Grid Expert',
    description: 'Complete the Grid lesson with a perfect quiz.',
    icon: 'grid',
    xpReward: 75,
  },
  {
    id: 'streak-3',
    title: 'On Fire',
    description: 'Reach a 3-day learning streak.',
    icon: 'flame',
    xpReward: 50,
  },
  {
    id: 'streak-7',
    title: 'Unstoppable',
    description: 'Reach a 7-day learning streak.',
    icon: 'flame',
    xpReward: 150,
  },
  {
    id: 'challenger',
    title: 'Challenger',
    description: 'Pass a code challenge with 100%.',
    icon: 'trophy',
    xpReward: 75,
  },
  {
    id: 'builder',
    title: 'Builder',
    description: 'Complete a guided project.',
    icon: 'rocket',
    xpReward: 100,
  },
  {
    id: 'tailwind-pro',
    title: 'Tailwind Pro',
    description: 'Reach level 5.',
    icon: 'crown',
    xpReward: 200,
  },
];
