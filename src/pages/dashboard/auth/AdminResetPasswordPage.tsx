import { useSearchParams } from 'react-router';
import { ResetPasswordForm } from '@/components/dashboard/auth/ResetPasswordForm';

// /admin/restablecer-contrasena?token= — estados de ejemplo: ?estado=vencido | listo
export const AdminResetPasswordPage = () => {
  const [params] = useSearchParams();
  const state = params.get('estado');

  return <ResetPasswordForm loginHref="/admin/iniciar-sesion" forgotHref="/admin/olvide-mi-contrasena" state={state === 'vencido' ? 'expired' : state === 'listo' ? 'done' : 'form'} />;
};
