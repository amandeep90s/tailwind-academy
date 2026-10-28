import { describe, expect, it } from 'vitest';
import { scoreQuiz, isCorrect } from '@/features/quizzes/scoring';
import { lessons } from '@/data/lessons';
import { learningPaths } from '@/data/lessons/paths';
import type { Lesson, QuizQuestion } from '@/types';
import { addDays, daysBetween, formatMinutes, lastNDays, toDayKey } from '@/utils/date';
import { getRecommendedLessons, pathCompletion } from '@/utils/lessons';
import { buildActivitySeries } from '@/utils/progress';
import { fillTemplate, renderTemplate } from '@/utils/template';

describe('template', () => {
  it('fills placeholders and blanks unknown keys', () => {
    expect(fillTemplate('<p class="{{a}} {{b}}">', { a: 'p-4' })).toBe('<p class="p-4 ">');
  });

  it('tidies whitespace inside class attributes', () => {
    expect(renderTemplate('<p class="  {{a}}   {{b}} text-sm ">', { a: 'p-4', b: '' })).toBe(
      '<p class="p-4 text-sm">',
    );
  });
});

describe('quiz scoring', () => {
  const questions: QuizQuestion[] = [
    { id: 'q1', prompt: '', options: [], correctOptionId: 'a', explanation: '' },
    { id: 'q2', prompt: '', options: [], correctOptionId: 'b', explanation: '' },
  ];

  it('counts correct answers', () => {
    expect(scoreQuiz(questions, { q1: 'a', q2: 'c' })).toEqual({ score: 1, total: 2, percent: 50 });
    expect(scoreQuiz(questions, {})).toEqual({ score: 0, total: 2, percent: 0 });
    expect(scoreQuiz([], {})).toEqual({ score: 0, total: 0, percent: 0 });
  });

  it('checks a single answer', () => {
    expect(isCorrect(questions[0], 'a')).toBe(true);
    expect(isCorrect(questions[0], undefined)).toBe(false);
  });
});

describe('date utils', () => {
  it('produces local day keys and day differences', () => {
    const d = new Date(2024, 0, 31);
    expect(toDayKey(d)).toBe('2024-01-31');
    expect(toDayKey(addDays(d, 1))).toBe('2024-02-01');
    expect(daysBetween('2024-02-28', '2024-03-01')).toBe(2);
  });

  it('lists the last N days oldest first', () => {
    expect(lastNDays(3, new Date(2024, 0, 2))).toEqual(['2023-12-31', '2024-01-01', '2024-01-02']);
  });

  it('formats minutes', () => {
    expect(formatMinutes(45)).toBe('45m');
    expect(formatMinutes(60)).toBe('1h');
    expect(formatMinutes(95)).toBe('1h 35m');
  });

  it('builds an activity series with zero-filled gaps', () => {
    const series = buildActivitySeries(
      { '2024-01-02': { xp: 30, minutes: 5 } },
      2,
      new Date(2024, 0, 2),
    );
    expect(series).toEqual([
      { day: '01-01', xp: 0, minutes: 0 },
      { day: '01-02', xp: 30, minutes: 5 },
    ]);
  });
});

describe('curriculum', () => {
  it('has unique lesson ids and valid quizzes', () => {
    const ids = lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const lesson of lessons) {
      expect(lesson.quiz.questions.length, lesson.id).toBeGreaterThan(0);
      for (const q of lesson.quiz.questions) {
        expect(
          q.options.map((o) => o.id),
          `${lesson.id}/${q.id}`,
        ).toContain(q.correctOptionId);
      }
      for (const control of lesson.preview.controls) {
        expect(control.options, `${lesson.id}/${control.id}`).toContain(control.defaultValue);
      }
    }
  });

  it('keeps the lightweight path outline in sync with lesson content', () => {
    for (const path of learningPaths) {
      const expected = lessons
        .filter((l) => l.pathId === path.id)
        .sort((a, b) => a.order - b.order)
        .map((l) => l.id);
      expect(path.lessonIds).toEqual(expected);
    }
  });
});

describe('lesson recommendations', () => {
  const make = (id: string, pathId: Lesson['pathId'], order: number) =>
    ({ id, pathId, order }) as Lesson;
  const list = [
    make('b1', 'beginner', 1),
    make('b2', 'beginner', 2),
    make('i1', 'intermediate', 1),
    make('a1', 'advanced', 1),
  ];

  it('prioritises the active path then curriculum order, skipping completed lessons', () => {
    expect(getRecommendedLessons(list, { b1: true }, 'beginner').map((l) => l.id)).toEqual([
      'b2',
      'i1',
      'a1',
    ]);
    expect(getRecommendedLessons(list, {}, 'advanced', 2).map((l) => l.id)).toEqual(['a1', 'b1']);
  });

  it('computes completion per path', () => {
    const beginner = pathCompletion(list, { b1: true }).find((p) => p.pathId === 'beginner');
    expect(beginner).toEqual({ pathId: 'beginner', done: 1, total: 2, percent: 50 });
  });
});
