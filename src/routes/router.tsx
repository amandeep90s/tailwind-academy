import { lazy } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { RouteError } from '@/pages/RouteError';
import { GuestRoute, ProtectedRoute } from './guards';

// Route-level code splitting: each page is its own chunk.
const LandingPage = lazy(() => import('@/pages/LandingPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const LoginPage = lazy(() => import('@/features/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/features/auth/ForgotPasswordPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'));
const LessonsPage = lazy(() => import('@/features/lessons/LessonsPage'));
const LessonDetailPage = lazy(() => import('@/features/lessons/LessonDetailPage'));
const QuizzesPage = lazy(() => import('@/features/quizzes/QuizzesPage'));
const PlaygroundPage = lazy(() => import('@/features/playground/PlaygroundPage'));
const LabsPage = lazy(() => import('@/features/labs/LabsPage'));
const UtilityExplorerPage = lazy(() => import('@/features/explorer/UtilityExplorerPage'));
const ChallengesPage = lazy(() => import('@/features/challenges/ChallengesPage'));
const ChallengeDetailPage = lazy(() => import('@/features/challenges/ChallengeDetailPage'));
const ProjectsPage = lazy(() => import('@/features/projects/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('@/features/projects/ProjectDetailPage'));
const ComponentLibraryPage = lazy(() => import('@/features/library/ComponentLibraryPage'));
const ProgressPage = lazy(() => import('@/features/progress/ProgressPage'));
const ProfilePage = lazy(() => import('@/features/account/ProfilePage'));
const SettingsPage = lazy(() => import('@/features/account/SettingsPage'));

export const routes: RouteObject[] = [
  {
    errorElement: <RouteError />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <LandingPage /> },
          {
            element: <GuestRoute />,
            children: [
              { path: 'login', element: <LoginPage /> },
              { path: 'register', element: <RegisterPage /> },
              { path: 'forgot-password', element: <ForgotPasswordPage /> },
            ],
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              { path: 'dashboard', element: <DashboardPage /> },
              { path: 'lessons', element: <LessonsPage /> },
              { path: 'lessons/:id', element: <LessonDetailPage /> },
              { path: 'quizzes', element: <QuizzesPage /> },
              { path: 'playground', element: <PlaygroundPage /> },
              { path: 'labs', element: <LabsPage /> },
              { path: 'utilities', element: <UtilityExplorerPage /> },
              { path: 'challenges', element: <ChallengesPage /> },
              { path: 'challenges/:id', element: <ChallengeDetailPage /> },
              { path: 'projects', element: <ProjectsPage /> },
              { path: 'projects/:id', element: <ProjectDetailPage /> },
              { path: 'components', element: <ComponentLibraryPage /> },
              { path: 'progress', element: <ProgressPage /> },
              { path: 'profile', element: <ProfilePage /> },
              { path: 'settings', element: <SettingsPage /> },
            ],
          },
        ],
      },
      { element: <PublicLayout />, children: [{ path: '*', element: <NotFoundPage /> }] },
    ],
  },
];

export const router = createBrowserRouter(routes);
