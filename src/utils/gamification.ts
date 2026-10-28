import { LEVEL_TITLES } from '@/constants/gamification';
import type { Achievement, ProgressRecord } from '@/types';

/**
 * Level curve: level n starts at 100 * (n - 1)^2 XP.
 * L1: 0, L2: 100, L3: 400, L4: 900, L5: 1600 …
 */
export function xpForLevel(level: number): number {
  return 100 * (level - 1) ** 2;
}

export function levelFromXp(xp: number): number {
  return Math.floor(Math.sqrt(Math.max(0, xp) / 100)) + 1;
}

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  /** 0–100 progress towards the next level. */
  percent: number;
}

export function getLevelInfo(xp: number): LevelInfo {
  const level = levelFromXp(xp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const percent = Math.round(((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100);
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  return { level, title, currentLevelXp, nextLevelXp, percent };
}

export interface AchievementContext {
  beginnerLessonIds: string[];
}

type AchievementCheck = (record: ProgressRecord, ctx: AchievementContext) => boolean;

const hasPerfectQuiz = (record: ProgressRecord, lessonId?: string) =>
  Object.entries(record.quizScores).some(
    ([id, attempt]) => (!lessonId || id === lessonId) && attempt.score === attempt.total,
  );

/** Rules are kept separate from the achievement catalogue (Open/Closed principle). */
export const ACHIEVEMENT_RULES: Record<string, AchievementCheck> = {
  'first-lesson': (r) => Object.keys(r.completedLessons).length >= 1,
  'quiz-ace': (r) => hasPerfectQuiz(r),
  'utility-master': (r, ctx) =>
    ctx.beginnerLessonIds.length > 0 && ctx.beginnerLessonIds.every((id) => r.completedLessons[id]),
  'grid-expert': (r) => Boolean(r.completedLessons['grid']) && hasPerfectQuiz(r, 'grid'),
  'streak-3': (r) => r.streak.longest >= 3,
  'streak-7': (r) => r.streak.longest >= 7,
  challenger: (r) => Object.values(r.challengeScores).some((score) => score === 100),
  builder: (r) => Object.keys(r.completedProjects).length >= 1,
  'tailwind-pro': (r) => levelFromXp(r.xp) >= 5,
};

/** Returns achievements that are satisfied but not yet unlocked. */
export function findNewAchievements(
  record: ProgressRecord,
  catalogue: Achievement[],
  ctx: AchievementContext,
): Achievement[] {
  const unlocked = new Set(record.achievements.map((a) => a.id));
  return catalogue.filter((a) => !unlocked.has(a.id) && ACHIEVEMENT_RULES[a.id]?.(record, ctx));
}

export function quizXp(score: number, total: number): number {
  const base = score * 10;
  return score === total && total > 0 ? base + 25 : base;
}
