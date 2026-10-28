import { Swords } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { Badge } from '@/components/ui/badge';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { EmptyState, ErrorState, PageHeader, Skeleton } from '@/components/ui/feedback';
import { DIFFICULTY_LABELS, DIFFICULTY_ORDER } from '@/constants/difficulty';
import { ROUTES } from '@/constants/navigation';
import { useChallenges } from '@/hooks/useContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUserProgress } from '@/store/progressStore';
import type { Difficulty } from '@/types';
import { cn } from '@/utils/cn';

export default function ChallengesPage() {
  useDocumentTitle('Challenges');
  const { data, isPending, isError, refetch } = useChallenges();
  const progress = useUserProgress();
  const [filter, setFilter] = useState<'all' | Difficulty>('all');
  const list = (data ?? []).filter((c) => filter === 'all' || c.difficulty === filter);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Practice"
        title="Code challenges"
        description="Recreate the target design, submit your solution and get instant automated feedback."
      />
      <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
        {(['all', ...DIFFICULTY_ORDER] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={filter === d}
            onClick={() => setFilter(d)}
            className={cn(
              'rounded-full border px-3 py-1 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
              filter === d ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
            )}
          >
            {d === 'all' ? 'All' : DIFFICULTY_LABELS[d]}
          </button>
        ))}
      </div>

      {isError ? (
        <ErrorState message="Could not load challenges." onRetry={() => refetch()} />
      ) : isPending ? (
        <Skeleton className="h-72" />
      ) : list.length === 0 ? (
        <EmptyState icon={Swords} title="No challenges here yet" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((challenge) => {
            const best = progress.challengeScores[challenge.id];
            return (
              <li key={challenge.id}>
                <Link
                  to={ROUTES.challenge(challenge.id)}
                  className="flex h-full flex-col rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <DifficultyBadge difficulty={challenge.difficulty} />
                    {best !== undefined && (
                      <Badge variant={best === 100 ? 'success' : 'secondary'}>Best {best}%</Badge>
                    )}
                  </div>
                  <h2 className="mt-3 font-semibold">{challenge.title}</h2>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">{challenge.summary}</p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {challenge.xp} XP · ~{challenge.estimatedMinutes} min
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
