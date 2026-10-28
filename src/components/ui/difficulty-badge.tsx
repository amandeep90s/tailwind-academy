import type { Difficulty } from '@/types';
import { DIFFICULTY_LABELS, DIFFICULTY_STYLES } from '@/constants/difficulty';
import { cn } from '@/utils/cn';

export function DifficultyBadge({
  difficulty,
  className,
}: {
  difficulty: Difficulty;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        DIFFICULTY_STYLES[difficulty],
        className,
      )}
    >
      {DIFFICULTY_LABELS[difficulty]}
    </span>
  );
}
