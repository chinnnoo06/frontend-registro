import { createBrowserRouter } from 'react-router';
import { HomePage } from '@/pages/landing/HomePage';
import { NotFoundPage } from '@/pages/dashboard/NotFoundPage';
import { dashboardRoutes } from './dashboardRoutes';

// Landing (`/` y páginas públicas) y dashboard (acceso y paneles) en un solo router.
export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  ...dashboardRoutes,
  { path: '*', element: <NotFoundPage /> },
]);
