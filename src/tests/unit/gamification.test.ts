import { describe, expect, it } from 'vitest';
import { achievements } from '@/data/achievements';
import { createEmptyProgress } from '@/store/progressStore';
import {
  findNewAchievements,
  getLevelInfo,
  levelFromXp,
  quizXp,
  xpForLevel,
} from '@/utils/gamification';

describe('level curve', () => {
  it('maps XP thresholds to levels', () => {
    expect(xpForLevel(1)).toBe(0);
    expect(xpForLevel(2)).toBe(100);
    expect(xpForLevel(3)).toBe(400);
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(99)).toBe(1);
    expect(levelFromXp(100)).toBe(2);
    expect(levelFromXp(399)).toBe(2);
    expect(levelFromXp(400)).toBe(3);
  });

  it('never returns a level below 1 for negative XP', () => {
    expect(levelFromXp(-50)).toBe(1);
  });

  it('computes progress within the current level', () => {
    const info = getLevelInfo(250);
    expect(info).toMatchObject({ level: 2, currentLevelXp: 100, nextLevelXp: 400, percent: 50 });
    expect(info.title).toBeTruthy();
  });
});

describe('quizXp', () => {
  it('awards 10 XP per correct answer plus a perfect bonus', () => {
    expect(quizXp(0, 3)).toBe(0);
    expect(quizXp(2, 3)).toBe(20);
    expect(quizXp(3, 3)).toBe(55);
  });

  it('does not grant the perfect bonus for empty quizzes', () => {
    expect(quizXp(0, 0)).toBe(0);
  });
});

describe('findNewAchievements', () => {
  const ctx = { beginnerLessonIds: ['a', 'b'] };

  it('unlocks first-lesson after completing a lesson', () => {
    const record = { ...createEmptyProgress(), completedLessons: { a: '2024-01-01' } };
    expect(findNewAchievements(record, achievements, ctx).map((a) => a.id)).toContain(
      'first-lesson',
    );
  });

  it('unlocks utility-master only when every beginner lesson is complete', () => {
    const partial = { ...createEmptyProgress(), completedLessons: { a: 'x' } };
    const full = { ...createEmptyProgress(), completedLessons: { a: 'x', b: 'y' } };
    expect(findNewAchievements(partial, achievements, ctx).map((a) => a.id)).not.toContain(
      'utility-master',
    );
    expect(findNewAchievements(full, achievements, ctx).map((a) => a.id)).toContain(
      'utility-master',
    );
  });

  it('requires a perfect grid quiz for grid-expert', () => {
    const record = {
      ...createEmptyProgress(),
      completedLessons: { grid: 'x' },
      quizScores: { grid: { score: 2, total: 3, attemptedAt: 'x' } },
    };
    expect(findNewAchievements(record, achievements, ctx).map((a) => a.id)).not.toContain(
      'grid-expert',
    );
    record.quizScores.grid.score = 3;
    expect(findNewAchievements(record, achievements, ctx).map((a) => a.id)).toContain(
      'grid-expert',
    );
  });

  it('skips achievements that are already unlocked', () => {
    const record = {
      ...createEmptyProgress(),
      completedLessons: { a: 'x' },
      achievements: [{ id: 'first-lesson', unlockedAt: 'x' }],
    };
    expect(findNewAchievements(record, achievements, ctx).map((a) => a.id)).not.toContain(
      'first-lesson',
    );
  });

  it('has a rule for every achievement in the catalogue', async () => {
    const { ACHIEVEMENT_RULES } = await import('@/utils/gamification');
    for (const a of achievements) expect(ACHIEVEMENT_RULES[a.id], a.id).toBeTypeOf('function');
  });
});
