import { LinkButton } from '../ui/buttons/LinkButton';
import { AuthResult } from './AuthResult';

type TConfirmEmailResultProps = {
  loginHref: string;
  state: 'done' | 'expired';
  email: string;
};

// Confirmación del cambio de correo: éxito (manda al login) o enlace vencido.
export const ConfirmEmailResult = ({ loginHref, state, email }: TConfirmEmailResultProps) =>
  state === 'expired' ? (
    <AuthResult tone="expired" title="Este enlace ya no sirve" actions={<LinkButton href={loginHref} size="lg" width="full">Ir a iniciar sesión</LinkButton>}>
      <p>El enlace para confirmar tu correo nuevo venció. Entra con tu correo actual y vuelve a pedir el cambio desde tu perfil.</p>
    </AuthResult>
  ) : (
    <AuthResult tone="success" title="Tu correo cambió" actions={<LinkButton href={loginHref} size="lg" width="full">Iniciar sesión</LinkButton>}>
      <p>
        Desde ahora entras con <strong className="font-semibold text-foreground">{email}</strong>. Por seguridad, cerramos tus sesiones abiertas.
      </p>
    </AuthResult>
  );
