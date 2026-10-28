import type { QuizQuestion } from '@/types';

export type QuizAnswers = Record<string, string>;

export interface QuizResult {
  score: number;
  total: number;
  percent: number;
}

export function scoreQuiz(questions: QuizQuestion[], answers: QuizAnswers): QuizResult {
  const score = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
  const total = questions.length;
  return { score, total, percent: total ? Math.round((score / total) * 100) : 0 };
}

export function isCorrect(question: QuizQuestion, optionId: string | undefined): boolean {
  return optionId === question.correctOptionId;
}
