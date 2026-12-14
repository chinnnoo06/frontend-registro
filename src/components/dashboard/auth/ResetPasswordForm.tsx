import { HiOutlineLockClosed } from 'react-icons/hi2';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ActionButton } from '../ui/buttons/ActionButton';
import { LinkButton } from '../ui/buttons/LinkButton';
import { TextField } from '../ui/form/TextField';
import { AuthHeading } from './AuthHeading';
import { AuthResult } from './AuthResult';

type TResetPasswordFormProps = {
  loginHref: string;
  forgotHref: string;
  state: 'form' | 'expired' | 'done';
};

const ICON = <HiOutlineLockClosed className="size-4.5 lg:size-5" />;

// Definir una contraseña nueva desde el enlace del correo. Incluye el estado de enlace vencido o usado.
export const ResetPasswordForm = ({ loginHref, forgotHref, state }: TResetPasswordFormProps) => {
  if (state === 'expired') {
    return (
      <AuthResult tone="expired" title="Este enlace ya no sirve" actions={<LinkButton href={forgotHref} size="lg" width="full">Pedir un enlace nuevo</LinkButton>}>
        <p>El enlace venció o ya se usó. Los enlaces para cambiar la contraseña duran 1 hora y sirven una sola vez.</p>
      </AuthResult>
    );
  }

  if (state === 'done') {
    return (
      <AuthResult tone="success" title="Listo, ya tienes contraseña nueva" actions={<LinkButton href={loginHref} size="lg" width="full">Iniciar sesión</LinkButton>}>
        <p>Cerramos las sesiones abiertas en otros equipos. Entra con tu contraseña nueva.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Crea una contraseña nueva">Elige una que no uses en otros sitios.</AuthHeading>
      <form className="space-y-5" noValidate onSubmit={(event) => event.preventDefault()}>
        <TextField label="Contraseña nueva" size="lg" type="password" autoComplete="new-password" placeholder="De 8 a 72 caracteres" minLength={8} maxLength={72} icon={ICON} help={PASSWORD_HELP} />
        <TextField label="Repítela" size="lg" type="password" autoComplete="new-password" placeholder="Escríbela otra vez" icon={ICON} />
        <ActionButton type="submit" size="lg" width="full">Guardar contraseña</ActionButton>
      </form>
    </>
  );
};
