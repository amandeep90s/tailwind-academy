import { CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { ROUTES } from '@/constants/navigation';
import type { Lesson } from '@/types';
import { cn } from '@/utils/cn';

export function LessonCard({
  lesson,
  completed,
  className,
}: {
  lesson: Lesson;
  completed?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={ROUTES.lesson(lesson.id)}
      className={cn(
        'group flex h-full flex-col rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <DifficultyBadge difficulty={lesson.pathId} />
        {completed && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
            <CheckCircle2 className="size-4" aria-hidden="true" /> Completed
          </span>
        )}
      </div>
      <h3 className="mt-3 font-semibold group-hover:text-primary">{lesson.title}</h3>
      <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted-foreground">{lesson.description}</p>
      <p className="mt-4 inline-flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="size-3.5" aria-hidden="true" /> {lesson.durationMinutes} min
      </p>
    </Link>
  );
}
