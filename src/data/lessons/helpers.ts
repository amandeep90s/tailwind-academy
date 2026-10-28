import type { Quiz, QuizQuestion } from '@/types';

type QuestionInput = [prompt: string, options: string[], correctIndex: number, explanation: string];

const OPTION_IDS = ['a', 'b', 'c', 'd', 'e'];

/** Compact quiz builder that keeps lesson data files readable. */
export function quiz(lessonId: string, title: string, questions: QuestionInput[]): Quiz {
  return {
    id: `${lessonId}-quiz`,
    title,
    questions: questions.map(([prompt, options, correctIndex, explanation], i): QuizQuestion => ({
      id: `${lessonId}-q${i + 1}`,
      prompt,
      options: options.map((label, j) => ({ id: OPTION_IDS[j], label })),
      correctOptionId: OPTION_IDS[correctIndex],
      explanation,
    })),
  };
}
