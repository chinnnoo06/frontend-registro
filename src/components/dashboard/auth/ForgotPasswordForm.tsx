import { useState } from 'react';
import { HiOutlineEnvelope } from 'react-icons/hi2';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { ActionButton } from '../ui/buttons/ActionButton';
import { LinkButton } from '../ui/buttons/LinkButton';
import { TextField } from '../ui/form/TextField';
import { AuthHeading } from './AuthHeading';
import { AuthResult } from './AuthResult';
import { BackLink } from './BackLink';

type TForgotPasswordFormProps = {
  loginHref: string;
  placeholder: string;
  /** Nota para el trabajador (solo en el acceso del dueño). */
  showWorkerNote?: boolean;
};

// Pedir el enlace para recuperar la contraseña. El mensaje de éxito es genérico a propósito.
export const ForgotPasswordForm = ({ loginHref, placeholder, showWorkerNote = false }: TForgotPasswordFormProps) => {
  const [sent, setSent] = useState(false);
  const { pending, wrap } = usePendingSubmit();

  if (sent) {
    return (
      <AuthResult tone="mail" title="Revisa tu correo" actions={<LinkButton href={loginHref} variant="outline" size="lg" width="full">Volver a iniciar sesión</LinkButton>}>
        <p>Si el correo está registrado, te mandamos un enlace para crear una contraseña nueva. Es válido por 1 hora.</p>
        <p>¿No llegó? Revisa tu carpeta de spam o vuelve a pedirlo en unos minutos.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Recupera tu contraseña" before={<BackLink href={loginHref}>Volver a iniciar sesión</BackLink>}>
        Escribe tu correo y te mandamos un enlace para crear una nueva. Es válido por 1 hora.
      </AuthHeading>
      <form
        className="space-y-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          wrap(() => setSent(true))(undefined);
        }}
      >
        <TextField label="Correo" size="lg" type="email" name="email" autoComplete="email" placeholder={placeholder} icon={<HiOutlineEnvelope className="size-4.5" />} />
        <ActionButton type="submit" size="lg" width="full" loading={pending} loadingText="Enviando…">Enviar enlace</ActionButton>
      </form>
      {showWorkerNote && (
        <div className="mt-10 rounded-xl border border-border bg-paper p-5 text-sm leading-relaxed">
          <p className="font-semibold text-foreground">¿Eres trabajador?</p>
          <p className="mt-1 text-muted-foreground">Pídele un enlace nuevo a tu patrón. Desde ahí defines otra contraseña.</p>
        </div>
      )}
    </>
  );
};
