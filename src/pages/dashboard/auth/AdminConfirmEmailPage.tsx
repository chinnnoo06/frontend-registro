import { useSearchParams } from 'react-router';
import { ConfirmEmailResult } from '@/components/dashboard/auth/ConfirmEmailResult';

// /admin/confirmar-correo?token= — estado de ejemplo: ?estado=vencido
export const AdminConfirmEmailPage = () => {
  const [params] = useSearchParams();

  return <ConfirmEmailResult loginHref="/admin/iniciar-sesion" email="operaciones@jormenda.com" state={params.get('estado') === 'vencido' ? 'expired' : 'done'} />;
};
