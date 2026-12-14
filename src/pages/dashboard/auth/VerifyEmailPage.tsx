import { useSearchParams } from 'react-router';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';

// /verificar-correo?token= — estados de ejemplo: ?estado=confirmado | vencido (por defecto, éxito)
export const VerifyEmailPage = () => {
  const [params] = useSearchParams();
  const state = params.get('estado');

  if (state === 'vencido') {
    return (
      <AuthResult tone="expired" title="Este enlace venció" actions={<LinkButton href="/iniciar-sesion" size="lg" width="full">Iniciar sesión para reenviarlo</LinkButton>}>
        <p>Los enlaces para confirmar el correo duran 24 horas. Inicia sesión y te mandamos uno nuevo.</p>
      </AuthResult>
    );
  }

  if (state === 'confirmado') {
    return (
      <AuthResult tone="success" title="Tu correo ya estaba confirmado" actions={<LinkButton href="/iniciar-sesion" size="lg" width="full">Iniciar sesión</LinkButton>}>
        <p>No tienes que hacer nada más. Entra con tu correo y tu contraseña.</p>
      </AuthResult>
    );
  }

  return (
    <AuthResult tone="success" title="¡Listo! Confirmaste tu correo" actions={<LinkButton href="/iniciar-sesion" size="lg" width="full">Iniciar sesión</LinkButton>}>
      <p>Ya estamos revisando los datos de tu empresa. Te avisamos por correo en cuanto quede lista para operar.</p>
    </AuthResult>
  );
};
