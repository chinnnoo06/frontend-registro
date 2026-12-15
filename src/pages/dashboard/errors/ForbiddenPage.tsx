import { HiOutlineShieldExclamation } from 'react-icons/hi2';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/403 — la cuenta no tiene permiso para esa pantalla.
export const ForbiddenPage = () => (
  <ErrorScreen icon={<HiOutlineShieldExclamation />} steps={["Revisa que entraste con la cuenta correcta.", "Pide acceso al dueño de la empresa.", "Regresa a tu inicio."]} code="403" title="No tienes acceso a esta pantalla">
    Tu cuenta no tiene permiso para ver esto. Si crees que es un error, pídele acceso al dueño de la empresa.
  </ErrorScreen>
);
