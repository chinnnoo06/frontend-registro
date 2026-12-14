import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/403 — la cuenta no tiene permiso para esa pantalla.
export const ForbiddenPage = () => (
  <ErrorScreen code="403" title="No tienes acceso a esta pantalla">
    Tu cuenta no tiene permiso para ver esto. Si crees que es un error, pídele acceso al dueño de la empresa.
  </ErrorScreen>
);
