import {
  BookOpen,
  Code2,
  Component,
  FlaskConical,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Search,
  Swords,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  dashboard: '/dashboard',
  lessons: '/lessons',
  lesson: (id: string) => `/lessons/${id}`,
  quizzes: '/quizzes',
  playground: '/playground',
  labs: '/labs',
  utilities: '/utilities',
  challenges: '/challenges',
  challenge: (id: string) => `/challenges/${id}`,
  projects: '/projects',
  project: (id: string) => `/projects/${id}`,
  components: '/components',
  progress: '/progress',
  profile: '/profile',
  settings: '/settings',
} as const;

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Learn',
    items: [
      { label: 'Dashboard', to: ROUTES.dashboard, icon: LayoutDashboard },
      { label: 'Lessons', to: ROUTES.lessons, icon: BookOpen },
      { label: 'Quizzes', to: ROUTES.quizzes, icon: ListChecks },
      { label: 'Visual Labs', to: ROUTES.labs, icon: FlaskConical },
    ],
  },
  {
    title: 'Practice',
    items: [
      { label: 'Playground', to: ROUTES.playground, icon: Code2 },
      { label: 'Challenges', to: ROUTES.challenges, icon: Swords },
      { label: 'Projects', to: ROUTES.projects, icon: FolderKanban },
    ],
  },
  {
    title: 'Reference',
    items: [
      { label: 'Utility Explorer', to: ROUTES.utilities, icon: Search },
      { label: 'Components', to: ROUTES.components, icon: Component },
      { label: 'Progress', to: ROUTES.progress, icon: TrendingUp },
    ],
  },
];
