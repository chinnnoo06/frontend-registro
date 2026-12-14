import { useSearchParams } from 'react-router';
import { ResetPasswordForm } from '@/components/dashboard/auth/ResetPasswordForm';

// /restablecer-contrasena?token= — estados de ejemplo: ?estado=vencido | listo
export const ResetPasswordPage = () => {
  const [params] = useSearchParams();
  const state = params.get('estado');

  return <ResetPasswordForm loginHref="/iniciar-sesion" forgotHref="/olvide-mi-contrasena" state={state === 'vencido' ? 'expired' : state === 'listo' ? 'done' : 'form'} />;
};
