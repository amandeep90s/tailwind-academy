import { NavLink } from 'react-router';
import { Progress } from '@/components/ui/progress';
import { NAV_SECTIONS } from '@/constants/navigation';
import { useUserProgress } from '@/store/progressStore';
import { cn } from '@/utils/cn';
import { getLevelInfo } from '@/utils/gamification';
import { Logo } from './Logo';

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { xp } = useUserProgress();
  const level = getLevelInfo(xp);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo to="/dashboard" />
      </div>
      <nav aria-label="Primary" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map(({ label, to, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring',
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )
                    }
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="m-3 rounded-xl border bg-linear-to-br from-primary/10 to-transparent p-4">
        <p className="text-xs text-muted-foreground">Level {level.level}</p>
        <p className="text-sm font-semibold">{level.title}</p>
        <Progress
          className="mt-3"
          value={level.percent}
          label={`Progress to level ${level.level + 1}`}
        />
        <p className="mt-2 text-xs text-muted-foreground tabular-nums">
          {xp} / {level.nextLevelXp} XP
        </p>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r bg-card lg:block">
      <SidebarContent />
    </aside>
  );
}
