import { LessonCard } from '@/components/lessons/LessonCard';
import { ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DIFFICULTY_LABELS, DIFFICULTY_ORDER } from '@/constants/difficulty';
import { useLearningPaths, useLessons } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useLearningPathStore } from '@/store/learningPathStore';
import { useUserProgress } from '@/store/progressStore';
import type { Difficulty } from '@/types';
import { pathCompletion } from '@/utils/lessons';

export default function LessonsPage() {
  useDocumentTitle('Learning paths');
  const lessonsQuery = useLessons();
  const pathsQuery = useLearningPaths();
  const { activePath, setActivePath } = useLearningPathStore();
  const progress = useUserProgress();

  const isError = lessonsQuery.isError || pathsQuery.isError;
  const isPending = lessonsQuery.isPending || pathsQuery.isPending;
  const lessons = lessonsQuery.data ?? [];
  const completion = pathCompletion(lessons, progress.completedLessons);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning paths"
        title="Learn Tailwind step by step"
        description="Four structured tracks take you from your first utility class to enterprise design systems."
      />

      {isError ? (
        <ErrorState
          message="Could not load the curriculum."
          onRetry={() => {
            lessonsQuery.refetch();
            pathsQuery.refetch();
          }}
        />
      ) : isPending ? (
        <Skeleton className="h-96" />
      ) : (
        <Tabs value={activePath} onValueChange={(v) => setActivePath(v as Difficulty)}>
          <TabsList aria-label="Learning paths" className="w-full overflow-x-auto sm:w-auto">
            {DIFFICULTY_ORDER.map((id) => (
              <TabsTrigger key={id} value={id}>
                {DIFFICULTY_LABELS[id]}
              </TabsTrigger>
            ))}
          </TabsList>
          {pathsQuery.data!.map((path) => {
            const stats = completion.find((c) => c.pathId === path.id)!;
            const pathLessons = path.lessonIds
              .map((id) => lessons.find((l) => l.id === id))
              .filter((l) => l !== undefined);
            return (
              <TabsContent key={path.id} value={path.id} className="space-y-6">
                <div className="rounded-xl border bg-card p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold">{path.title}</h2>
                      <p className="text-sm text-muted-foreground">{path.description}</p>
                    </div>
                    <p className="text-sm font-medium">
                      {stats.done}/{stats.total} lessons
                    </p>
                  </div>
                  <Progress
                    className="mt-4"
                    value={stats.percent}
                    label={`${path.title} completion`}
                  />
                </div>
                <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {pathLessons.map((lesson) => (
                    <li key={lesson.id}>
                      <LessonCard
                        lesson={lesson}
                        completed={Boolean(progress.completedLessons[lesson.id])}
                      />
                    </li>
                  ))}
                </ol>
              </TabsContent>
            );
          })}
        </Tabs>
      )}
    </div>
  );
}
