import { useSearchParams } from 'react-router';
import { ActivateAccountForm } from '@/components/dashboard/auth/ActivateAccountForm';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { InvitedBy } from '@/components/dashboard/auth/InvitedBy';

// /activar-cuenta?token= — estados de ejemplo: ?estado=vencido | bloqueada
export const ActivateAccountPage = () => {
  const [params] = useSearchParams();
  const state = params.get('estado');

  if (state === 'vencido') {
    return (
      <AuthResult tone="expired" title="Este enlace ya no sirve">
        <p>Venció o ya se usó. Pídele uno nuevo a tu patrón.</p>
      </AuthResult>
    );
  }

  if (state === 'bloqueada') {
    return (
      <AuthResult tone="blocked" title="Por ahora no puedes activar tu cuenta">
        <p>Habla con tu patrón.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Hola, Héctor" before={<InvitedBy initials="TB" company="Transportes del Bajío" text="te invitó" />}>
        Crea tu contraseña para empezar a registrar tu jornada desde el celular.
      </AuthHeading>
      <ActivateAccountForm />
    </>
  );
};
