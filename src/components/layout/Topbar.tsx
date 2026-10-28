import { Flame, LogOut, Menu, Settings, Sparkles, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { ROUTES } from '@/constants/navigation';
import { AssistantPanel } from '@/features/assistant/AssistantPanel';
import { useAuthStore } from '@/store/authStore';
import { useUserProgress } from '@/store/progressStore';
import { cn } from '@/utils/cn';
import { SidebarContent } from './Sidebar';
import { ThemeToggle } from './ThemeToggle';

export function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { streak, xp } = useUserProgress();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.login);
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open navigation"
        onClick={() => setMenuOpen(true)}
      >
        <Menu aria-hidden="true" />
      </Button>
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent side="left" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Navigation</DialogTitle>
          <SidebarContent onNavigate={() => setMenuOpen(false)} />
        </DialogContent>
      </Dialog>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <div
          className="hidden items-center gap-3 rounded-full border px-3 py-1 text-sm sm:flex"
          aria-label={`${streak.current} day streak, ${xp} XP`}
        >
          <span
            className={cn(
              'flex items-center gap-1 font-medium',
              streak.current > 0 ? 'text-orange-600 dark:text-orange-400' : 'text-muted-foreground',
            )}
          >
            <Flame className="size-4" aria-hidden="true" />
            {streak.current}
          </span>
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="font-medium tabular-nums">{xp} XP</span>
        </div>

        <Button variant="outline" size="sm" onClick={() => setAssistantOpen(true)}>
          <Sparkles aria-hidden="true" />
          <span className="hidden sm:inline">Ask AI</span>
          <span className="sr-only sm:hidden">Ask AI tutor</span>
        </Button>
        <AssistantPanel open={assistantOpen} onOpenChange={setAssistantOpen} />

        <ThemeToggle />
        <Button asChild variant="ghost" size="icon" aria-label="Settings">
          <Link to={ROUTES.settings}>
            <Settings aria-hidden="true" />
          </Link>
        </Button>
        <Link
          to={ROUTES.profile}
          className="ml-1 flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-ring"
          aria-label={`Profile: ${user?.name ?? 'Learner'}`}
        >
          <span
            className={cn(
              'grid size-9 place-items-center rounded-full text-sm font-semibold text-white',
              user?.avatarColor ?? 'bg-sky-600',
            )}
          >
            {user?.name?.charAt(0).toUpperCase() ?? <User className="size-4" aria-hidden="true" />}
          </span>
        </Link>
        <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Log out">
          <LogOut aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}
