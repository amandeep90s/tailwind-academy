import { BookOpen, Clock, FolderKanban, ListChecks, Swords, Trophy } from 'lucide-react';
import { PathCompletionChart, QuizScoreChart, XpActivityChart } from '@/components/charts/Charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader, Skeleton } from '@/components/ui/feedback';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/ui/stat-card';
import { DIFFICULTY_LABELS } from '@/constants/difficulty';
import { achievements } from '@/data/achievements';
import { useLessons } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUserProgress } from '@/store/progressStore';
import { formatMinutes } from '@/utils/date';
import { getLevelInfo } from '@/utils/gamification';
import { pathCompletion } from '@/utils/lessons';
import { AchievementGrid } from './AchievementGrid';

export default function ProgressPage() {
  useDocumentTitle('Progress');
  const progress = useUserProgress();
  const { data: lessons, isPending } = useLessons();
  const level = getLevelInfo(progress.xp);

  const paths = pathCompletion(lessons ?? [], progress.completedLessons);
  const quizzes = Object.entries(progress.quizScores).map(([lessonId, q]) => ({
    name: lessons?.find((l) => l.id === lessonId)?.title ?? lessonId,
    percent: Math.round((q.score / q.total) * 100),
  }));
  const avgQuiz = quizzes.length
    ? Math.round(quizzes.reduce((s, q) => s + q.percent, 0) / quizzes.length)
    : 0;
  const challengeScores = Object.values(progress.challengeScores);
  const avgChallenge = challengeScores.length
    ? Math.round(challengeScores.reduce((s, v) => s + v, 0) / challengeScores.length)
    : 0;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Progress"
        title="Your learning analytics"
        description={`Level ${level.level} · ${level.title} · ${progress.xp} XP`}
      />

      <section aria-label="Statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={BookOpen}
          label="Lessons completed"
          value={Object.keys(progress.completedLessons).length}
          accent="from-emerald-500 to-teal-500"
        />
        <StatCard
          icon={ListChecks}
          label="Average quiz score"
          value={`${avgQuiz}%`}
          hint={`${quizzes.length} quizzes attempted`}
        />
        <StatCard
          icon={Swords}
          label="Average challenge score"
          value={`${avgChallenge}%`}
          hint={`${challengeScores.length} challenges attempted`}
          accent="from-rose-500 to-orange-500"
        />
        <StatCard
          icon={FolderKanban}
          label="Projects completed"
          value={Object.keys(progress.completedProjects).length}
          accent="from-violet-500 to-fuchsia-500"
        />
        <StatCard
          icon={Clock}
          label="Learning time"
          value={formatMinutes(progress.learningMinutes)}
          accent="from-sky-500 to-cyan-500"
        />
        <StatCard
          icon={Trophy}
          label="Achievements"
          value={`${progress.achievements.length}/${achievements.length}`}
          accent="from-amber-500 to-orange-500"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Learning paths</CardTitle>
            <CardDescription>Completion per track</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isPending ? (
              <Skeleton className="h-40" />
            ) : (
              paths.map((p) => (
                <div key={p.pathId} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{DIFFICULTY_LABELS[p.pathId]}</span>
                    <span className="text-muted-foreground">
                      {p.done}/{p.total}
                    </span>
                  </div>
                  <Progress value={p.percent} label={`${DIFFICULTY_LABELS[p.pathId]} path`} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Path completion</CardTitle>
          </CardHeader>
          <CardContent>
            <PathCompletionChart
              data={paths.map((p) => ({ name: DIFFICULTY_LABELS[p.pathId], percent: p.percent }))}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>XP activity</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <XpActivityChart activity={progress.activity} days={30} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quiz scores</CardTitle>
          </CardHeader>
          <CardContent>
            {quizzes.length ? (
              <QuizScoreChart data={quizzes} />
            ) : (
              <p className="text-sm text-muted-foreground">
                Complete a quiz to see your scores here.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <section aria-labelledby="achievements-heading" className="space-y-4">
        <h2 id="achievements-heading" className="text-lg font-semibold">
          Achievements & badges
        </h2>
        <AchievementGrid unlocked={progress.achievements} />
      </section>
    </div>
  );
}
