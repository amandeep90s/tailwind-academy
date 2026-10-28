import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/constants/app';
import type { Difficulty } from '@/types';

interface LearningPathState {
  activePath: Difficulty;
  lastLessonByPath: Partial<Record<Difficulty, string>>;
  setActivePath: (path: Difficulty) => void;
  setLastLesson: (path: Difficulty, lessonId: string) => void;
}

export const useLearningPathStore = create<LearningPathState>()(
  persist(
    (set) => ({
      activePath: 'beginner',
      lastLessonByPath: {},
      setActivePath: (activePath) => set({ activePath }),
      setLastLesson: (path, lessonId) =>
        set((s) => ({ lastLessonByPath: { ...s.lastLessonByPath, [path]: lessonId } })),
    }),
    { name: STORAGE_KEYS.learningPath },
  ),
);
