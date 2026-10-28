import {
  Brain,
  Crown,
  Flame,
  Grid3x3,
  Lock,
  Rocket,
  Sparkles,
  Target,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { achievements } from '@/data/achievements';
import type { AchievementIcon, UnlockedAchievement } from '@/types';
import { cn } from '@/utils/cn';

const ICONS: Record<AchievementIcon, LucideIcon> = {
  sparkles: Sparkles,
  flame: Flame,
  trophy: Trophy,
  grid: Grid3x3,
  brain: Brain,
  rocket: Rocket,
  crown: Crown,
  target: Target,
};

interface AchievementGridProps {
  unlocked: UnlockedAchievement[];
  limit?: number;
  compact?: boolean;
}

export function AchievementGrid({ unlocked, limit, compact = false }: AchievementGridProps) {
  const unlockedIds = new Set(unlocked.map((a) => a.id));
  const list = [...achievements]
    .sort((a, b) => Number(unlockedIds.has(b.id)) - Number(unlockedIds.has(a.id)))
    .slice(0, limit);

  return (
    <ul
      className={cn(
        'grid gap-3',
        compact ? 'grid-cols-3 sm:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {list.map((achievement) => {
        const isUnlocked = unlockedIds.has(achievement.id);
        const Icon = isUnlocked ? ICONS[achievement.icon] : Lock;
        return (
          <li
            key={achievement.id}
            className={cn(
              'flex items-center gap-3 rounded-xl border p-3',
              compact && 'flex-col text-center',
              isUnlocked ? 'bg-card' : 'bg-muted/40 opacity-70',
            )}
          >
            <span
              className={cn(
                'grid size-10 shrink-0 place-items-center rounded-full',
                isUnlocked
                  ? 'bg-linear-to-br from-amber-400 to-orange-500 text-white'
                  : 'bg-muted text-muted-foreground',
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {achievement.title}
                <span className="sr-only">{isUnlocked ? ' (unlocked)' : ' (locked)'}</span>
              </p>
              {!compact && (
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
