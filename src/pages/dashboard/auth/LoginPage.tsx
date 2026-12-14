import { useSearchParams } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { LoginForm } from '@/components/dashboard/auth/LoginForm';

// /iniciar-sesion — estados de ejemplo: ?estado=error | verificar
export const LoginPage = () => {
  const [params] = useSearchParams();
  const state = params.get('estado');

  return (
    <>
      <AuthHeading title="Inicia sesión">Entra a tu panel para ver la jornada de tu gente, o a tu app para marcar la tuya.</AuthHeading>
      <LoginForm demoState={state === 'error' ? 'error' : state === 'verificar' ? 'verify' : undefined} />
    </>
  );
};
