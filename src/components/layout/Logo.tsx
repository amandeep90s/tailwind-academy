import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';

export function Logo({ className, to = '/' }: { className?: string; to?: string }) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-2 rounded-md font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-ring',
        className,
      )}
    >
      <span className="grid size-8 place-items-center rounded-lg bg-linear-to-br from-sky-500 to-indigo-600 text-white shadow-sm">
        <GraduationCap className="size-5" aria-hidden="true" />
      </span>
      <span>
        Tailwind <span className="text-primary">Academy</span>
      </span>
    </Link>
  );
}
