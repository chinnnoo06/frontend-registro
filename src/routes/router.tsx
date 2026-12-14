import { createBrowserRouter } from 'react-router';
import { HomePage } from '@/pages/landing/HomePage';
import { NotFoundPage } from '@/pages/dashboard/NotFoundPage';
import { ForbiddenPage } from '@/pages/dashboard/errors/ForbiddenPage';
import { MaintenancePage } from '@/pages/dashboard/errors/MaintenancePage';
import { ServerErrorPage } from '@/pages/dashboard/errors/ServerErrorPage';
import { UnauthorizedPage } from '@/pages/dashboard/errors/UnauthorizedPage';
import { dashboardRoutes } from './dashboardRoutes';

// Landing (`/` y páginas públicas) y dashboard (acceso y paneles) en un solo router.
// Si una pantalla se rompe, se muestra el error 500 en vez de una página en blanco.
export const router = createBrowserRouter([
  {
    errorElement: <ServerErrorPage />,
    children: [
      { path: '/', element: <HomePage /> },
      ...dashboardRoutes,
      { path: '/error/401', element: <UnauthorizedPage /> },
      { path: '/error/403', element: <ForbiddenPage /> },
      { path: '/error/500', element: <ServerErrorPage /> },
      { path: '/error/503', element: <MaintenancePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
