import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/shared/ProtectedRoute';

import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import CreateTestPage from '@/pages/CreateTestPage';
import EditTestPage from '@/pages/EditTestPage';
import AddQuestionsPage from '@/pages/AddQuestionsPage';
import PreviewPage from '@/pages/PreviewPage';

import { ROUTES } from '@/constants/routes';

export const router = createBrowserRouter([
  // Public Routes
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },

  // Protected Routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: (
          <Navigate
            to={ROUTES.DASHBOARD}
            replace
          />
        ),
      },

      {
        path: ROUTES.DASHBOARD,
        element: <DashboardPage />,
      },

      {
        path: ROUTES.TEST_CREATE,
        element: <CreateTestPage />,
      },

      {
        path: '/tests/:id/edit',
        element: <EditTestPage />,
      },

      {
        path: '/tests/:id/questions',
        element: <AddQuestionsPage />,
      },

      {
        path: '/tests/:id/preview',
        element: <PreviewPage />,
      },
    ],
  },

  // 404 Route
  {
    path: '*',
    element: (
      <Navigate
        to={ROUTES.LOGIN}
        replace
      />
    ),
  },
]);