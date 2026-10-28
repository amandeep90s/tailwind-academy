import { CalendarDays, Flame, Mail, Settings, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ROUTES } from '@/constants/navigation';
import { AchievementGrid } from '@/features/progress/AchievementGrid';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAuthStore } from '@/store/authStore';
import { useUserProgress } from '@/store/progressStore';
import { getLevelInfo } from '@/utils/gamification';

export default function ProfilePage() {
  useDocumentTitle('Profile');
  const user = useAuthStore((s) => s.user)!;
  const progress = useUserProgress();
  const level = getLevelInfo(progress.xp);
  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div
          className="h-28 bg-linear-to-r from-sky-500 via-indigo-500 to-fuchsia-500"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-12 flex flex-col gap-3 sm:flex-row sm:items-end">
            <span
              className="grid size-24 place-items-center rounded-full border-4 border-card text-2xl font-bold text-white shadow"
              style={{ backgroundColor: user.avatarColor }}
              aria-hidden="true"
            >
              {initials}
            </span>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Mail className="size-4" aria-hidden="true" /> {user.email}
              </p>
            </div>
          </div>
          <Button asChild variant="outline">
            <Link to={ROUTES.settings}>
              <Settings aria-hidden="true" /> Edit profile
            </Link>
          </Button>
        </div>
        {user.bio && <p className="px-6 pb-6 text-sm">{user.bio}</p>}
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>
              Level {level.level} · {level.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Progress value={level.percent} label="Progress to next level" />
            <p className="text-xs text-muted-foreground">
              {progress.xp} XP total · {level.nextLevelXp - progress.xp} XP to level{' '}
              {level.level + 1}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-3 pt-5 text-sm">
            <p className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" aria-hidden="true" /> {progress.xp} XP
            </p>
            <p className="flex items-center gap-2">
              <Flame className="size-4 text-orange-500" aria-hidden="true" />{' '}
              {progress.streak.current}-day streak (best {progress.streak.longest})
            </p>
            <p className="flex items-center gap-2">
              <CalendarDays className="size-4 text-muted-foreground" aria-hidden="true" /> Joined{' '}
              {new Date(user.createdAt).toLocaleDateString(undefined, {
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </CardContent>
        </Card>
      </div>

      <section aria-labelledby="badges-heading" className="space-y-4">
        <h2 id="badges-heading" className="text-lg font-semibold">
          Badges
        </h2>
        <AchievementGrid unlocked={progress.achievements} />
      </section>
    </div>
  );
}
