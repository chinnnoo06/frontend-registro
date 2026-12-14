import { LockKeyhole } from 'lucide-react';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/401 — la sesión venció o no hay sesión.
export const UnauthorizedPage = () => (
  <ErrorScreen icon={<LockKeyhole />} steps={["Entra de nuevo con tu correo o usuario.", "Si olvidaste tu contraseña, usa «¿La olvidaste?».", "Si eres trabajador, pide a tu patrón un enlace nuevo."]} code="401" title="Tu sesión terminó">
    Por seguridad cerramos tu sesión después de un tiempo sin usarla. Entra de nuevo con tu correo o usuario y tu contraseña.
  </ErrorScreen>
);
