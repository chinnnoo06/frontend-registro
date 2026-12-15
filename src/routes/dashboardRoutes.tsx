import { OwnerAccountPage } from '@/pages/dashboard/owner/settings/OwnerAccountPage';
import { OwnerAppearancePage } from '@/pages/dashboard/owner/settings/OwnerAppearancePage';
import { OwnerPasswordPage } from '@/pages/dashboard/owner/settings/OwnerPasswordPage';
import { WeekStartPage } from '@/pages/dashboard/owner/settings/WeekStartPage';
import { AdminAppearancePage } from '@/pages/dashboard/admin/settings/AdminAppearancePage';
import { AdminPasswordPage } from '@/pages/dashboard/admin/settings/AdminPasswordPage';
import { Navigate, type RouteObject } from 'react-router';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { OwnerLayout } from '@/layouts/OwnerLayout';
import { WorkerLayout } from '@/layouts/WorkerLayout';
import { AdminAccountPage } from '@/pages/dashboard/admin/AdminAccountPage';
import { AdminCompaniesPage } from '@/pages/dashboard/admin/AdminCompaniesPage';
import { AdminCompanyAuditLogPage } from '@/pages/dashboard/admin/AdminCompanyAuditLogPage';
import { AdminCompanyDetailPage } from '@/pages/dashboard/admin/AdminCompanyDetailPage';
import { InvitationsPage } from '@/pages/dashboard/admin/InvitationsPage';
import { ActivateAccountPage } from '@/pages/dashboard/auth/ActivateAccountPage';
import { AdminConfirmEmailPage } from '@/pages/dashboard/auth/AdminConfirmEmailPage';
import { AdminForgotPasswordPage } from '@/pages/dashboard/auth/AdminForgotPasswordPage';
import { AdminLoginPage } from '@/pages/dashboard/auth/AdminLoginPage';
import { AdminResetPasswordPage } from '@/pages/dashboard/auth/AdminResetPasswordPage';
import { ConfirmEmailPage } from '@/pages/dashboard/auth/ConfirmEmailPage';
import { ForgotPasswordPage } from '@/pages/dashboard/auth/ForgotPasswordPage';
import { LoginPage } from '@/pages/dashboard/auth/LoginPage';
import { RegisterPage } from '@/pages/dashboard/auth/RegisterPage';
import { ResetPasswordPage } from '@/pages/dashboard/auth/ResetPasswordPage';
import { VerifyEmailPage } from '@/pages/dashboard/auth/VerifyEmailPage';
import { InReviewPage } from '@/pages/dashboard/company-status/InReviewPage';
import { RejectedPage } from '@/pages/dashboard/company-status/RejectedPage';
import { SuspendedPage } from '@/pages/dashboard/company-status/SuspendedPage';
import { AuditLogPage } from '@/pages/dashboard/owner/AuditLogPage';
import { CompanyDataPage } from '@/pages/dashboard/owner/CompanyDataPage';
import { CorrectionsPage } from '@/pages/dashboard/owner/CorrectionsPage';
import { EditWorkerPage } from '@/pages/dashboard/owner/EditWorkerPage';
import { LegalNoticesPage } from '@/pages/dashboard/owner/LegalNoticesPage';
import { NewWorkerPage } from '@/pages/dashboard/owner/NewWorkerPage';
import { OwnerHomePage } from '@/pages/dashboard/owner/OwnerHomePage';
import { OwnerNotificationsPage } from '@/pages/dashboard/owner/OwnerNotificationsPage';
import { OwnerProfilePage } from '@/pages/dashboard/owner/OwnerProfilePage';
import { PlanPage } from '@/pages/dashboard/owner/PlanPage';
import { ReportsPage } from '@/pages/dashboard/owner/ReportsPage';
import { WeeklyCutPage } from '@/pages/dashboard/owner/WeeklyCutPage';
import { WorkerConditionsPage } from '@/pages/dashboard/owner/WorkerConditionsPage';
import { WorkerDetailPage } from '@/pages/dashboard/owner/WorkerDetailPage';
import { WorkerRecordsPage } from '@/pages/dashboard/owner/WorkerRecordsPage';
import { WorkerWeekPage as OwnerWorkerWeekPage } from '@/pages/dashboard/owner/WorkerWeekPage';
import { WorkersPage } from '@/pages/dashboard/owner/WorkersPage';
import { NewCorrectionPage } from '@/pages/dashboard/worker/NewCorrectionPage';
import { WorkerCorrectionsPage } from '@/pages/dashboard/worker/WorkerCorrectionsPage';
import { WorkerHistoryPage } from '@/pages/dashboard/worker/WorkerHistoryPage';
import { WorkerHomePage } from '@/pages/dashboard/worker/WorkerHomePage';
import { WorkerNotificationsPage } from '@/pages/dashboard/worker/WorkerNotificationsPage';
import { WorkerProfilePage } from '@/pages/dashboard/worker/WorkerProfilePage';
import { WorkerWeekPage } from '@/pages/dashboard/worker/WorkerWeekPage';

// Rutas del dashboard (ver rutas-frontend.md). Sin protección de sesión todavía: fase de diseño.
export const dashboardRoutes: RouteObject[] = [
  {
    element: <AuthLayout />,
    children: [
      { path: 'iniciar-sesion', element: <LoginPage /> },
      { path: 'registro', element: <RegisterPage /> },
      { path: 'verificar-correo', element: <VerifyEmailPage /> },
      { path: 'olvide-mi-contrasena', element: <ForgotPasswordPage /> },
      { path: 'restablecer-contrasena', element: <ResetPasswordPage /> },
      { path: 'confirmar-correo', element: <ConfirmEmailPage /> },
      { path: 'activar-cuenta', element: <ActivateAccountPage /> },
      { path: 'empresa/en-revision', element: <InReviewPage /> },
      { path: 'empresa/rechazada', element: <RejectedPage /> },
      { path: 'empresa/suspendida', element: <SuspendedPage /> },
      { path: 'admin/iniciar-sesion', element: <AdminLoginPage /> },
      { path: 'admin/olvide-mi-contrasena', element: <AdminForgotPasswordPage /> },
      { path: 'admin/restablecer-contrasena', element: <AdminResetPasswordPage /> },
      { path: 'admin/confirmar-correo', element: <AdminConfirmEmailPage /> },
    ],
  },
  {
    path: 'empresa',
    element: <OwnerLayout />,
    children: [
      { index: true, element: <Navigate to="inicio" replace /> },
      { path: 'inicio', element: <OwnerHomePage /> },
      { path: 'trabajadores', element: <WorkersPage /> },
      { path: 'trabajadores/nuevo', element: <NewWorkerPage /> },
      { path: 'trabajadores/:workerId', element: <WorkerDetailPage /> },
      { path: 'trabajadores/:workerId/editar', element: <EditWorkerPage /> },
      { path: 'trabajadores/:workerId/semana', element: <OwnerWorkerWeekPage /> },
      { path: 'trabajadores/:workerId/registros', element: <WorkerRecordsPage /> },
      { path: 'trabajadores/:workerId/condiciones', element: <WorkerConditionsPage /> },
      { path: 'corte-semanal', element: <WeeklyCutPage /> },
      { path: 'correcciones', element: <CorrectionsPage /> },
      { path: 'reportes', element: <ReportsPage /> },
      { path: 'bitacora', element: <AuditLogPage /> },
      { path: 'notificaciones', element: <OwnerNotificationsPage /> },
      { path: 'avisos-legales', element: <LegalNoticesPage /> },
      { path: 'datos', element: <CompanyDataPage /> },
      { path: 'plan', element: <PlanPage /> },
      { path: 'perfil', element: <OwnerProfilePage /> },
      { path: 'perfil/cuenta', element: <OwnerAccountPage /> },
      { path: 'perfil/contrasena', element: <OwnerPasswordPage /> },
      { path: 'perfil/apariencia', element: <OwnerAppearancePage /> },
      { path: 'datos/semana', element: <WeekStartPage /> },
    ],
  },
  {
    path: 'trabajador',
    element: <WorkerLayout />,
    children: [
      { index: true, element: <WorkerHomePage /> },
      { path: 'semana', element: <WorkerWeekPage /> },
      { path: 'historial', element: <WorkerHistoryPage /> },
      { path: 'correcciones', element: <WorkerCorrectionsPage /> },
      { path: 'correcciones/nueva', element: <NewCorrectionPage /> },
      { path: 'notificaciones', element: <WorkerNotificationsPage /> },
      { path: 'perfil', element: <WorkerProfilePage /> },
    ],
  },
  {
    path: 'admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="empresas" replace /> },
      { path: 'empresas', element: <AdminCompaniesPage /> },
      { path: 'empresas/:companyId', element: <AdminCompanyDetailPage /> },
      { path: 'empresas/:companyId/bitacora', element: <AdminCompanyAuditLogPage /> },
      { path: 'invitaciones', element: <InvitationsPage /> },
      { path: 'mi-cuenta', element: <AdminAccountPage /> },
      { path: 'mi-cuenta/contrasena', element: <AdminPasswordPage /> },
      { path: 'mi-cuenta/apariencia', element: <AdminAppearancePage /> },
    ],
  },
];
