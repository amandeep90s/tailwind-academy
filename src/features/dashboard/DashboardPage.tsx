import { ArrowRight, BookOpen, Clock, Flame, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router';
import { XpActivityChart } from '@/components/charts/Charts';
import { LessonCard } from '@/components/lessons/LessonCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState, ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/ui/stat-card';
import { ROUTES } from '@/constants/navigation';
import { achievements } from '@/data/achievements';
import { AchievementGrid } from '@/features/progress/AchievementGrid';
import { useLessons } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAuthStore } from '@/store/authStore';
import { useLearningPathStore } from '@/store/learningPathStore';
import { usePreferencesStore } from '@/store/preferencesStore';
import { useUserProgress } from '@/store/progressStore';
import { formatMinutes, toDayKey } from '@/utils/date';
import { getLevelInfo } from '@/utils/gamification';
import { getRecommendedLessons } from '@/utils/lessons';
import { minutesToday } from '@/utils/progress';

export default function DashboardPage() {
  useDocumentTitle('Dashboard');
  const user = useAuthStore((s) => s.user);
  const activePath = useLearningPathStore((s) => s.activePath);
  const dailyGoal = usePreferencesStore((s) => s.dailyGoalMinutes);
  const progress = useUserProgress();
  const { data: lessons, isPending, isError, refetch } = useLessons();

  const level = getLevelInfo(progress.xp);
  const completedCount = Object.keys(progress.completedLessons).length;
  const today = minutesToday(progress, toDayKey());
  const firstName = user?.name.split(' ')[0] ?? 'there';

  const recent = (lessons ?? []).length
    ? progress.recentlyViewed
        .map((id) => lessons!.find((l) => l.id === id))
        .filter((l) => l !== undefined)
    : [];
  const recommended = lessons
    ? getRecommendedLessons(lessons, progress.completedLessons, activePath)
    : [];
  const continueLesson = recent.find((l) => !progress.completedLessons[l.id]) ?? recommended[0];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Dashboard"
        title={`Welcome back, ${firstName} 👋`}
        description="Pick up where you left off and keep your streak alive."
        actions={
          continueLesson && (
            <Button asChild>
              <Link to={ROUTES.lesson(continueLesson.id)}>
                Continue: {continueLesson.title} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )
        }
      />

      <section aria-label="Your stats" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Sparkles}
          label="Total XP"
          value={progress.xp.toLocaleString()}
          hint={`Level ${level.level} · ${level.title}`}
        />
        <StatCard
          icon={Flame}
          label="Current streak"
          value={`${progress.streak.current} days`}
          hint={`Longest: ${progress.streak.longest} days`}
          accent="from-orange-500 to-rose-500"
        />
        <StatCard
          icon={BookOpen}
          label="Lessons completed"
          value={`${completedCount}/${lessons?.length ?? '–'}`}
          accent="from-emerald-500 to-teal-500"
        />
        <StatCard
          icon={Clock}
          label="Learning time"
          value={formatMinutes(progress.learningMinutes)}
          hint={`Today: ${formatMinutes(today)}`}
          accent="from-violet-500 to-fuchsia-500"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>XP activity</CardTitle>
            <CardDescription>Experience earned over the last 14 days</CardDescription>
          </CardHeader>
          <CardContent>
            <XpActivityChart activity={progress.activity} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Level {level.level}</CardTitle>
            <CardDescription>{level.title}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Progress value={level.percent} label="Progress to next level" />
              <p className="text-xs text-muted-foreground">
                {progress.xp - level.currentLevelXp} / {level.nextLevelXp - level.currentLevelXp} XP
                to level {level.level + 1}
              </p>
            </div>
            <div className="space-y-2">
              <Progress
                value={Math.min(100, (today / dailyGoal) * 100)}
                label="Daily goal"
                indicatorClassName="bg-success"
              />
              <p className="text-xs text-muted-foreground">
                Daily goal: {formatMinutes(today)} of {formatMinutes(dailyGoal)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <section aria-labelledby="recommended-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="recommended-heading" className="text-lg font-semibold">
            Recommended for you
          </h2>
          <Link to={ROUTES.lessons} className="text-sm font-medium text-primary hover:underline">
            All lessons
          </Link>
        </div>
        {isError ? (
          <ErrorState message="Could not load lessons." onRetry={() => refetch()} />
        ) : isPending ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-40" />
            ))}
          </div>
        ) : recommended.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Trophy}
            title="You've completed every lesson!"
            description="Try the challenges and projects next."
          />
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recently viewed</CardTitle>
          </CardHeader>
          <CardContent>
            {recent.length ? (
              <ul className="divide-y">
                {recent.map((lesson) => (
                  <li key={lesson.id}>
                    <Link
                      to={ROUTES.lesson(lesson.id)}
                      className="flex items-center justify-between gap-3 py-3 text-sm hover:text-primary"
                    >
                      <span className="font-medium">{lesson.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {progress.completedLessons[lesson.id]
                          ? 'Completed'
                          : `${lesson.durationMinutes} min`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Lessons you open will appear here.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>
                {progress.achievements.length} of {achievements.length} unlocked
              </CardDescription>
            </div>
            <Link to={ROUTES.progress} className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <AchievementGrid unlocked={progress.achievements} limit={4} compact />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
