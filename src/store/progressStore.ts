import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/constants/app';
import { MINUTES, RECENTLY_VIEWED_LIMIT, XP_REWARDS } from '@/constants/gamification';
import { achievements } from '@/data/achievements';
import { learningPaths } from '@/data/lessons/paths';
import type { ProgressRecord } from '@/types';
import { daysBetween, toDayKey } from '@/utils/date';
import { findNewAchievements, quizXp } from '@/utils/gamification';
import { getCurrentUserId, useAuthStore } from './authStore';
import { toast } from './toastStore';

export const createEmptyProgress = (): ProgressRecord => ({
  xp: 0,
  completedLessons: {},
  quizScores: {},
  challengeScores: {},
  projectSteps: {},
  completedProjects: {},
  achievements: [],
  recentlyViewed: [],
  activity: {},
  streak: { current: 0, longest: 0, lastActiveDate: null },
  learningMinutes: 0,
});

export const EMPTY_PROGRESS: ProgressRecord = Object.freeze(
  createEmptyProgress(),
) as ProgressRecord;

const achievementContext = {
  beginnerLessonIds: learningPaths.find((p) => p.id === 'beginner')?.lessonIds ?? [],
};

/** Applies XP/minutes to today's activity and updates the streak. Pure. */
export function applyActivity(
  record: ProgressRecord,
  xp: number,
  minutes: number,
  now = new Date(),
): ProgressRecord {
  const today = toDayKey(now);
  const prev = record.activity[today] ?? { xp: 0, minutes: 0 };
  const { streak } = record;

  let current = streak.current;
  if (streak.lastActiveDate !== today) {
    const gap = streak.lastActiveDate ? daysBetween(streak.lastActiveDate, today) : Infinity;
    current = gap === 1 ? streak.current + 1 : 1;
  }

  return {
    ...record,
    xp: Math.max(0, record.xp + xp),
    learningMinutes: record.learningMinutes + minutes,
    activity: {
      ...record.activity,
      [today]: { xp: Math.max(0, prev.xp + xp), minutes: prev.minutes + minutes },
    },
    streak: { current, longest: Math.max(streak.longest, current), lastActiveDate: today },
  };
}

/** Unlocks newly satisfied achievements (including those enabled by achievement XP). */
function unlockAchievements(record: ProgressRecord): ProgressRecord {
  let next = record;
  for (let guard = 0; guard < achievements.length; guard++) {
    const unlocked = findNewAchievements(next, achievements, achievementContext);
    if (unlocked.length === 0) break;
    const now = new Date().toISOString();
    const reward = unlocked.reduce((sum, a) => sum + a.xpReward, 0);
    next = applyActivity(
      {
        ...next,
        achievements: [
          ...next.achievements,
          ...unlocked.map((a) => ({ id: a.id, unlockedAt: now })),
        ],
      },
      reward,
      0,
    );
    unlocked.forEach((a) =>
      toast({
        tone: 'achievement',
        title: `Achievement unlocked: ${a.title}`,
        description: `${a.description} +${a.xpReward} XP`,
      }),
    );
  }
  return next;
}

interface ProgressState {
  records: Record<string, ProgressRecord>;
  viewLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string, minutes: number) => void;
  recordQuiz: (lessonId: string, score: number, total: number) => number;
  recordChallenge: (challengeId: string, score: number, xp: number) => number;
  toggleProjectStep: (
    projectId: string,
    stepId: string,
    totalSteps: number,
    projectXp: number,
  ) => void;
  awardXp: (xp: number, minutes?: number) => void;
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => {
      /** Central mutation pipeline: update → achievements → persist for the current user. */
      const mutate = (
        updater: (record: ProgressRecord) => ProgressRecord,
        withAchievements = true,
      ) => {
        const userId = getCurrentUserId();
        const current = get().records[userId] ?? createEmptyProgress();
        let next = updater(current);
        if (withAchievements) next = unlockAchievements(next);
        set((s) => ({ records: { ...s.records, [userId]: next } }));
      };

      return {
        records: {},

        viewLesson(lessonId) {
          mutate(
            (r) => ({
              ...r,
              recentlyViewed: [lessonId, ...r.recentlyViewed.filter((id) => id !== lessonId)].slice(
                0,
                RECENTLY_VIEWED_LIMIT,
              ),
            }),
            false,
          );
        },

        completeLesson(lessonId, minutes) {
          mutate((r) => {
            if (r.completedLessons[lessonId]) return r;
            const updated = {
              ...r,
              completedLessons: { ...r.completedLessons, [lessonId]: new Date().toISOString() },
            };
            toast({
              tone: 'success',
              title: 'Lesson complete!',
              description: `+${XP_REWARDS.lessonComplete} XP`,
            });
            return applyActivity(updated, XP_REWARDS.lessonComplete, minutes);
          });
        },

        recordQuiz(lessonId, score, total) {
          let gained = 0;
          mutate((r) => {
            const best = r.quizScores[lessonId];
            const isBetter = !best || score > best.score;
            gained = Math.max(
              0,
              quizXp(score, total) - (best ? quizXp(best.score, best.total) : 0),
            );
            const updated = isBetter
              ? {
                  ...r,
                  quizScores: {
                    ...r.quizScores,
                    [lessonId]: { score, total, attemptedAt: new Date().toISOString() },
                  },
                }
              : r;
            return applyActivity(updated, gained, 0);
          });
          return gained;
        },

        recordChallenge(challengeId, score, xp) {
          let gained = 0;
          mutate((r) => {
            const previous = r.challengeScores[challengeId] ?? 0;
            const firstPass = score === 100 && previous < 100;
            gained = firstPass ? xp : 0;
            const updated = {
              ...r,
              challengeScores: { ...r.challengeScores, [challengeId]: Math.max(previous, score) },
            };
            return applyActivity(updated, gained, MINUTES.challenge);
          });
          return gained;
        },

        toggleProjectStep(projectId, stepId, totalSteps, projectXp) {
          mutate((r) => {
            const steps = r.projectSteps[projectId] ?? [];
            const done = steps.includes(stepId);
            const nextSteps = done ? steps.filter((s) => s !== stepId) : [...steps, stepId];
            let updated: ProgressRecord = {
              ...r,
              projectSteps: { ...r.projectSteps, [projectId]: nextSteps },
            };
            let xp = done ? -XP_REWARDS.projectStep : XP_REWARDS.projectStep;
            if (!done && nextSteps.length === totalSteps && !r.completedProjects[projectId]) {
              updated = {
                ...updated,
                completedProjects: {
                  ...r.completedProjects,
                  [projectId]: new Date().toISOString(),
                },
              };
              xp += projectXp;
              toast({
                tone: 'success',
                title: 'Project complete!',
                description: `+${projectXp} XP bonus`,
              });
            }
            return applyActivity(updated, xp, done ? 0 : MINUTES.projectStep);
          });
        },

        awardXp(xp, minutes = 0) {
          mutate((r) => applyActivity(r, xp, minutes));
        },

        resetProgress() {
          const userId = getCurrentUserId();
          set((s) => ({ records: { ...s.records, [userId]: createEmptyProgress() } }));
        },
      };
    },
    { name: STORAGE_KEYS.progress, version: 1 },
  ),
);

/** Progress for the signed-in user. Returns a stable empty record when none exists. */
export function useUserProgress(): ProgressRecord {
  const userId = useAuthStore((s) => s.user?.id ?? 'guest');
  return useProgressStore((s) => s.records[userId] ?? EMPTY_PROGRESS);
}
