import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { XP_REWARDS } from '@/constants/gamification';
import { applyActivity, createEmptyProgress, useProgressStore } from '@/store/progressStore';
import { useToastStore } from '@/store/toastStore';
import { signIn, testUser } from '../test-utils';

const record = () => useProgressStore.getState().records['user-test'];

describe('applyActivity (streaks)', () => {
  const day = (d: number) => new Date(2024, 4, d, 12);

  it('starts a streak on first activity', () => {
    const next = applyActivity(createEmptyProgress(), 10, 5, day(1));
    expect(next.streak).toEqual({ current: 1, longest: 1, lastActiveDate: '2024-05-01' });
    expect(next.activity['2024-05-01']).toEqual({ xp: 10, minutes: 5 });
  });

  it('increments on consecutive days and does not double count the same day', () => {
    let r = applyActivity(createEmptyProgress(), 10, 0, day(1));
    r = applyActivity(r, 10, 0, day(1));
    r = applyActivity(r, 10, 0, day(2));
    expect(r.streak.current).toBe(2);
    expect(r.activity['2024-05-01'].xp).toBe(20);
  });

  it('resets after a missed day but keeps the longest streak', () => {
    let r = createEmptyProgress();
    for (const d of [1, 2, 3]) r = applyActivity(r, 1, 0, day(d));
    r = applyActivity(r, 1, 0, day(5));
    expect(r.streak).toMatchObject({ current: 1, longest: 3 });
  });

  it('never lets XP go negative', () => {
    expect(applyActivity(createEmptyProgress(), -100, 0, day(1)).xp).toBe(0);
  });
});

describe('progress store', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2024, 4, 10, 12));
    signIn();
    useProgressStore.setState({ records: {} });
    useToastStore.setState({ toasts: [] });
  });
  afterEach(() => vi.useRealTimers());

  it('completes a lesson once, awarding XP, minutes and the first-lesson badge', () => {
    const { completeLesson } = useProgressStore.getState();
    completeLesson('colors', 8);
    completeLesson('colors', 8);
    const r = record();
    expect(Object.keys(r.completedLessons)).toEqual(['colors']);
    expect(r.learningMinutes).toBe(8);
    expect(r.achievements.map((a) => a.id)).toContain('first-lesson');
    expect(r.xp).toBeGreaterThanOrEqual(XP_REWARDS.lessonComplete);
    expect(useToastStore.getState().toasts.some((t) => t.tone === 'achievement')).toBe(true);
  });

  it('only awards quiz XP for improvements', () => {
    const { recordQuiz } = useProgressStore.getState();
    expect(recordQuiz('colors', 1, 3)).toBe(10);
    expect(recordQuiz('colors', 1, 3)).toBe(0);
    expect(recordQuiz('colors', 0, 3)).toBe(0);
    expect(recordQuiz('colors', 3, 3)).toBe(45);
    expect(record().quizScores.colors).toMatchObject({ score: 3, total: 3 });
    expect(record().achievements.map((a) => a.id)).toContain('quiz-ace');
  });

  it('awards challenge XP only on the first perfect pass and keeps the best score', () => {
    const { recordChallenge } = useProgressStore.getState();
    expect(recordChallenge('c1', 50, 100)).toBe(0);
    expect(recordChallenge('c1', 100, 100)).toBe(100);
    expect(recordChallenge('c1', 100, 100)).toBe(0);
    expect(recordChallenge('c1', 40, 100)).toBe(0);
    expect(record().challengeScores.c1).toBe(100);
  });

  it('completes a project when all steps are checked and refunds XP on uncheck', () => {
    const { toggleProjectStep } = useProgressStore.getState();
    toggleProjectStep('p1', 's1', 2, 150);
    expect(record().xp).toBe(XP_REWARDS.projectStep);
    toggleProjectStep('p1', 's1', 2, 150);
    expect(record().xp).toBe(0);
    toggleProjectStep('p1', 's1', 2, 150);
    toggleProjectStep('p1', 's2', 2, 150);
    expect(record().completedProjects.p1).toBeDefined();
    expect(record().achievements.map((a) => a.id)).toContain('builder');
  });

  it('keeps progress separate per user and can reset it', () => {
    useProgressStore.getState().awardXp(30);
    signIn({ ...testUser, id: 'other' });
    expect(useProgressStore.getState().records.other).toBeUndefined();
    signIn();
    useProgressStore.getState().resetProgress();
    expect(record().xp).toBe(0);
  });

  it('tracks recently viewed lessons without duplicates', () => {
    const { viewLesson } = useProgressStore.getState();
    ['a', 'b', 'a', 'c'].forEach(viewLesson);
    expect(record().recentlyViewed).toEqual(['c', 'a', 'b']);
  });
});
