import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { ContentRenderer } from '@/components/lessons/ContentRenderer';
import { InteractivePreview } from '@/components/lessons/InteractivePreview';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { ErrorState, Skeleton } from '@/components/ui/feedback';
import { StaticPreview } from '@/components/ui/static-preview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ROUTES } from '@/constants/navigation';
import { Quiz } from '@/features/quizzes/Quiz';
import { useLesson, useLessons } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useLearningPathStore } from '@/store/learningPathStore';
import { useProgressStore, useUserProgress } from '@/store/progressStore';

export default function LessonDetailPage() {
  const { id = '' } = useParams();
  const { data: lesson, isPending, isError, refetch } = useLesson(id);
  const { data: lessons } = useLessons();
  const progress = useUserProgress();
  const viewLesson = useProgressStore((s) => s.viewLesson);
  const completeLesson = useProgressStore((s) => s.completeLesson);
  const recordQuiz = useProgressStore((s) => s.recordQuiz);
  const setLastLesson = useLearningPathStore((s) => s.setLastLesson);
  useDocumentTitle(lesson?.title ?? 'Lesson');

  useEffect(() => {
    if (!lesson) return;
    viewLesson(lesson.id);
    setLastLesson(lesson.pathId, lesson.id);
  }, [lesson, viewLesson, setLastLesson]);

  if (isError)
    return <ErrorState message="This lesson could not be found." onRetry={() => refetch()} />;
  if (isPending) return <Skeleton className="h-[60vh]" />;

  const ordered = lessons ?? [];
  const position = ordered.findIndex((l) => l.id === lesson.id);
  const prev = position > 0 ? ordered[position - 1] : undefined;
  const next = position >= 0 && position < ordered.length - 1 ? ordered[position + 1] : undefined;
  const isComplete = Boolean(progress.completedLessons[lesson.id]);
  const bestQuiz = progress.quizScores[lesson.id];

  return (
    <article className="mx-auto max-w-4xl space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to={ROUTES.lessons} className="hover:text-foreground">
          Lessons
        </Link>{' '}
        / <span aria-current="page">{lesson.title}</span>
      </nav>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <DifficultyBadge difficulty={lesson.pathId} />
          <Badge variant="secondary">
            <Clock className="size-3" aria-hidden="true" /> {lesson.durationMinutes} min
          </Badge>
          {isComplete && (
            <Badge variant="success">
              <CheckCircle2 className="size-3" aria-hidden="true" /> Completed
            </Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{lesson.title}</h1>
        <p className="text-lg text-muted-foreground">{lesson.description}</p>
      </header>

      <Tabs defaultValue="theory">
        <TabsList aria-label="Lesson sections" className="w-full overflow-x-auto sm:w-auto">
          <TabsTrigger value="theory">Theory</TabsTrigger>
          <TabsTrigger value="examples">Examples</TabsTrigger>
          <TabsTrigger value="preview">Try it</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="theory">
          <ContentRenderer blocks={lesson.theory} />
        </TabsContent>

        <TabsContent value="examples" className="space-y-8">
          {lesson.examples.map((example) => (
            <section key={example.title} className="space-y-3">
              <h2 className="text-lg font-semibold">{example.title}</h2>
              <p className="text-sm text-muted-foreground">{example.description}</p>
              <StaticPreview html={example.code} label={`${example.title} preview`} />
              <CodeBlock code={example.code} />
            </section>
          ))}
        </TabsContent>

        <TabsContent value="preview">
          <InteractivePreview preview={lesson.preview} />
        </TabsContent>

        <TabsContent value="quiz" className="space-y-3">
          {bestQuiz && (
            <p className="text-sm text-muted-foreground">
              Best score: {bestQuiz.score}/{bestQuiz.total}
            </p>
          )}
          <Quiz
            key={lesson.id}
            quiz={lesson.quiz}
            onComplete={(score, total) => recordQuiz(lesson.id, score, total)}
          />
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <h2 className="text-lg font-semibold">Key takeaways</h2>
          <ul className="space-y-2">
            {lesson.summary.map((point) => (
              <li key={point} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>

      <footer className="flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button
          onClick={() => completeLesson(lesson.id, lesson.durationMinutes)}
          disabled={isComplete}
          variant={isComplete ? 'secondary' : 'default'}
        >
          <CheckCircle2 aria-hidden="true" /> {isComplete ? 'Lesson completed' : 'Mark as complete'}
        </Button>
        <div className="flex gap-2">
          {prev && (
            <Button asChild variant="outline">
              <Link to={ROUTES.lesson(prev.id)} aria-label={`Previous lesson: ${prev.title}`}>
                <ArrowLeft aria-hidden="true" /> Previous
              </Link>
            </Button>
          )}
          {next && (
            <Button asChild variant="outline">
              <Link to={ROUTES.lesson(next.id)} aria-label={`Next lesson: ${next.title}`}>
                Next <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
      </footer>
    </article>
  );
}
