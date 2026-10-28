import {
  ArrowRight,
  BookOpen,
  Code2,
  FlaskConical,
  Swords,
  Trophy,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Logo } from '@/components/layout/Logo';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { selectIsAuthenticated, useAuthStore } from '@/store/authStore';

const FEATURES = [
  {
    icon: BookOpen,
    title: '18 structured lessons',
    text: 'From utilities to enterprise design systems, across four learning paths.',
  },
  {
    icon: FlaskConical,
    title: 'Visual labs',
    text: 'Drag sliders and toggle utilities to see exactly what each class does.',
  },
  {
    icon: Code2,
    title: 'Live playground',
    text: 'Monaco-powered editor with an instant, sandboxed Tailwind preview.',
  },
  {
    icon: Swords,
    title: 'Code challenges',
    text: 'Recreate target designs and get automatic feedback on your solution.',
  },
  {
    icon: Trophy,
    title: 'XP, levels & badges',
    text: 'Stay motivated with streaks, achievements and a clear progression.',
  },
  {
    icon: TrendingUp,
    title: 'Progress analytics',
    text: 'Charts and stats that show how far you have come.',
  },
];

export default function LandingPage() {
  useDocumentTitle('Learn Tailwind CSS interactively');
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex h-16 w-full max-w-7xl shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav aria-label="Account" className="flex items-center gap-2">
          <ThemeToggle />
          {isAuthenticated ? (
            <Button asChild>
              <Link to={ROUTES.dashboard}>Go to dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link to={ROUTES.login}>Log in</Link>
              </Button>
              <Button asChild>
                <Link to={ROUTES.register}>Start learning</Link>
              </Button>
            </>
          )}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <section className="relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-40 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-linear-to-r from-sky-400/30 via-indigo-400/30 to-fuchsia-400/30 blur-3xl"
          />
          <div className="mx-auto max-w-4xl px-4 pt-16 pb-20 text-center sm:pt-24">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground"
            >
              <span className="size-2 rounded-full bg-success" aria-hidden="true" /> Updated for
              Tailwind CSS v4
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl"
            >
              Master Tailwind CSS by{' '}
              <span className="bg-linear-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-300 dark:to-indigo-300">
                building
              </span>
              , not just reading.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
            >
              Interactive lessons, visual labs, a live playground, real challenges and guided
              projects — with XP, streaks and badges to keep you going.
            </motion.p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to={isAuthenticated ? ROUTES.dashboard : ROUTES.register}>
                  Start learning free <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to={ROUTES.login}>Try the demo account</Link>
              </Button>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="features-heading"
          className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8"
        >
          <h2 id="features-heading" className="sr-only">
            Features
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="shrink-0 border-t py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Tailwind Academy. Built with React, TypeScript and Tailwind
        CSS.
      </footer>
    </div>
  );
}
