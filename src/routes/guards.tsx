import { Navigate, Outlet, useLocation } from 'react-router';
import { ROUTES } from '@/constants/navigation';
import { selectIsAuthenticated, useAuthStore } from '@/store/authStore';

/** Redirects unauthenticated users to login, remembering where they were going. */
export function ProtectedRoute() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}

/** Keeps signed-in users away from login/register pages. */
export function GuestRoute() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  if (isAuthenticated) return <Navigate to={ROUTES.dashboard} replace />;
  return <Outlet />;
}
