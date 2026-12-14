import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { RegisterForm } from '@/components/dashboard/auth/RegisterForm';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';

const INVALID = {
  vencida: { title: 'Esta invitación venció', text: 'Las invitaciones duran 7 días. Escríbenos por WhatsApp y te mandamos una nueva.' },
  usada: { title: 'Esta invitación ya se usó', text: 'Con ella ya se registró una empresa. Si es la tuya, inicia sesión; si no, pídenos otra.' },
  invalida: { title: 'Esta invitación no es válida', text: 'Revisa que copiaste el enlace completo. Si el problema sigue, escríbenos por WhatsApp.' },
} as const;

// /registro?token= — estados de ejemplo: ?estado=vencida | usada | invalida | enviado
export const RegisterPage = () => {
  const [params] = useSearchParams();
  const state = params.get('estado');
  const [submitted, setSubmitted] = useState(false);
  const sent = submitted || state === 'enviado';

  if (state && state in INVALID) {
    const { title, text } = INVALID[state as keyof typeof INVALID];
    return (
      <AuthResult
        tone="expired"
        title={title}
        actions={
          <>
            <LinkButton href="https://wa.me/" size="lg" width="full">Escribir por WhatsApp</LinkButton>
            <LinkButton href="/iniciar-sesion" variant="outline" size="lg" width="full">Iniciar sesión</LinkButton>
          </>
        }
      >
        <p>{text}</p>
      </AuthResult>
    );
  }

  if (sent) {
    return (
      <AuthResult tone="mail" title="Revisa tu correo para confirmar tu cuenta" actions={<LinkButton href="/iniciar-sesion" variant="outline" size="lg" width="full">Ir a iniciar sesión</LinkButton>}>
        <p>
          Te mandamos un enlace a <strong className="font-semibold text-foreground">laura@transportesdelbajio.mx</strong>. Al confirmarlo, revisamos los datos de tu empresa y te avisamos cuando quede lista para operar.
        </p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Registra tu empresa" before={<StatusBadge tone="active" className="mb-5">Invitación válida hasta el 17 de enero, 17:05</StatusBadge>}>
        Lo llenas una sola vez. Revisamos tus datos y te avisamos cuando tu empresa quede lista para operar.
      </AuthHeading>
      <RegisterForm onSubmit={() => setSubmitted(true)} />
    </>
  );
};
