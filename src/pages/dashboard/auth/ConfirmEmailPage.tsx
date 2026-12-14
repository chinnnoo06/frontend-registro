import { useSearchParams } from 'react-router';
import { ConfirmEmailResult } from '@/components/dashboard/auth/ConfirmEmailResult';
import { OWNER } from '@/utils/data/company';

// /confirmar-correo?token= — estado de ejemplo: ?estado=vencido
export const ConfirmEmailPage = () => {
  const [params] = useSearchParams();

  return <ConfirmEmailResult loginHref="/iniciar-sesion" email={OWNER.pendingEmail} state={params.get('estado') === 'vencido' ? 'expired' : 'done'} />;
};
