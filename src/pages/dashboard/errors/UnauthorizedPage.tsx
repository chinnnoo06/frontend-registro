import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/401 — la sesión venció o no hay sesión.
export const UnauthorizedPage = () => (
  <ErrorScreen code="401" title="Tu sesión terminó">
    Por seguridad cerramos tu sesión después de un tiempo sin usarla. Entra de nuevo con tu correo o usuario y tu contraseña.
  </ErrorScreen>
);
