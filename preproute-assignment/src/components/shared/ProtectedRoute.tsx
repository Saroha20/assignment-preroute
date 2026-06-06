import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store';
import { ROUTES } from '@/constants/routes';

/**
 * Wraps protected routes.
 * - Authenticated users → render the matched child route via <Outlet />
 * - Unauthenticated users → redirect to /login, preserving the intended path
 *   in location state so we can redirect back after login.
 */
export function ProtectedRoute() {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}