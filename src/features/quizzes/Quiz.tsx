import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { Quiz as QuizModel } from '@/types';
import { cn } from '@/utils/cn';
import { isCorrect, scoreQuiz } from './scoring';

interface QuizProps {
  quiz: QuizModel;
  /** Called once when the learner finishes; returns XP earned (if any). */
  onComplete?: (score: number, total: number) => number | void;
}

/** Multiple-choice quiz with instant feedback, explanations and scoring. */
export function Quiz({ quiz, onComplete }: QuizProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  const question = quiz.questions[index];
  const selected = answers[question?.id ?? ''];
  const total = quiz.questions.length;

  const choose = (optionId: string) => {
    if (selected) return;
    setAnswers((a) => ({ ...a, [question.id]: optionId }));
  };

  const next = () => {
    if (index < total - 1) {
      setIndex(index + 1);
      return;
    }
    const { score } = scoreQuiz(quiz.questions, answers);
    setXpEarned(onComplete?.(score, total) || 0);
    setFinished(true);
  };

  const restart = () => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
    setXpEarned(0);
  };

  if (finished) {
    const { score, percent } = scoreQuiz(quiz.questions, answers);
    return (
      <div role="status" className="space-y-4 rounded-xl border bg-card p-6 text-center">
        <p className="text-sm font-medium text-muted-foreground">Quiz complete</p>
        <p className="text-4xl font-bold">
          {score}/{total}
        </p>
        <p className="text-muted-foreground">
          {percent === 100
            ? 'Perfect score! 🎉'
            : percent >= 60
              ? 'Nice work — keep going!'
              : 'Review the lesson and try again.'}
        </p>
        {xpEarned > 0 && <p className="font-semibold text-primary">+{xpEarned} XP</p>}
        <Button variant="outline" onClick={restart}>
          <RotateCcw aria-hidden="true" /> Try again
        </Button>
      </div>
    );
  }

  return (
    <section aria-labelledby={`${quiz.id}-q`} className="space-y-4">
      <Progress
        value={((index + (selected ? 1 : 0)) / total) * 100}
        label={`Question ${index + 1} of ${total}`}
      />
      <p className="text-sm text-muted-foreground">
        Question {index + 1} of {total}
      </p>
      <h3 id={`${quiz.id}-q`} className="text-lg font-semibold">
        {question.prompt}
      </h3>
      <div role="radiogroup" aria-labelledby={`${quiz.id}-q`} className="grid gap-2">
        {question.options.map((option, i) => {
          const isSelected = selected === option.id;
          const isAnswer = option.id === question.correctOptionId;
          const showState = Boolean(selected);
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={showState}
              onClick={() => choose(option.id)}
              className={cn(
                'flex items-center gap-3 rounded-lg border p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default',
                !showState && 'hover:border-primary hover:bg-primary/5',
                showState && isAnswer && 'border-success bg-success/10',
                showState && isSelected && !isAnswer && 'border-destructive bg-destructive/10',
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-md border bg-muted text-xs font-semibold">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 font-mono text-sm">{option.label}</span>
              {showState && isAnswer && (
                <CheckCircle2 className="size-5 text-success" aria-label="Correct answer" />
              )}
              {showState && isSelected && !isAnswer && (
                <XCircle className="size-5 text-destructive" aria-label="Your answer" />
              )}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {selected && (
          <div
            className={cn(
              'rounded-lg border p-4 text-sm',
              isCorrect(question, selected)
                ? 'border-success/40 bg-success/5'
                : 'border-destructive/40 bg-destructive/5',
            )}
          >
            <p className="font-semibold">
              {isCorrect(question, selected) ? 'Correct!' : 'Not quite.'}
            </p>
            <p className="mt-1 text-muted-foreground">{question.explanation}</p>
          </div>
        )}
      </div>
      <div className="flex justify-end">
        <Button onClick={next} disabled={!selected}>
          {index < total - 1 ? 'Next question' : 'See results'}
        </Button>
      </div>
    </section>
  );
}
