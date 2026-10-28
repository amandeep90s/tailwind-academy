import { ListChecks } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useLessons } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProgressStore, useUserProgress } from '@/store/progressStore';
import type { Lesson } from '@/types';
import { Quiz } from './Quiz';

export default function QuizzesPage() {
  useDocumentTitle('Quizzes');
  const { data: lessons, isPending, isError, refetch } = useLessons();
  const progress = useUserProgress();
  const recordQuiz = useProgressStore((s) => s.recordQuiz);
  const [active, setActive] = useState<Lesson | null>(null);

  const attempted = Object.keys(progress.quizScores).length;
  const perfect = Object.values(progress.quizScores).filter((q) => q.score === q.total).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quizzes"
        title="Test your knowledge"
        description={`Every lesson ends with a quiz. ${attempted} attempted · ${perfect} perfect.`}
      />
      {isError ? (
        <ErrorState message="Could not load quizzes." onRetry={() => refetch()} />
      ) : isPending ? (
        <Skeleton className="h-80" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {lessons.map((lesson) => {
            const best = progress.quizScores[lesson.id];
            return (
              <li key={lesson.id} className="flex flex-col rounded-xl border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <DifficultyBadge difficulty={lesson.pathId} />
                  {best && (
                    <Badge variant={best.score === best.total ? 'success' : 'secondary'}>
                      Best {best.score}/{best.total}
                    </Badge>
                  )}
                </div>
                <h2 className="mt-3 font-semibold">{lesson.quiz.title}</h2>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">
                  {lesson.quiz.questions.length} questions
                </p>
                <Button className="mt-4" variant="outline" onClick={() => setActive(lesson)}>
                  <ListChecks aria-hidden="true" /> {best ? 'Retake quiz' : 'Start quiz'}
                </Button>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-2xl">
          {active && (
            <>
              <DialogTitle>{active.quiz.title}</DialogTitle>
              <DialogDescription>Choose an answer to get instant feedback.</DialogDescription>
              <div className="mt-4">
                <Quiz
                  quiz={active.quiz}
                  onComplete={(score, total) => recordQuiz(active.id, score, total)}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
