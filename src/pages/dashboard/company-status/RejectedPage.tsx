import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { RejectedCompanyForm } from '@/components/dashboard/company-status/RejectedCompanyForm';
import { Notice } from '@/components/dashboard/ui/Notice';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';

// /empresa/rechazada — muestra el motivo y deja corregir y reenviar.
export const RejectedPage = () => (
  <>
    <AuthHeading title="Necesitamos que corrijas tus datos" before={<StatusBadge tone="alert" className="mb-5">Rechazada</StatusBadge>}>
      Revisamos el registro de <strong className="font-semibold text-foreground">Ferretería El Clavo</strong> y encontramos un problema. Corrígelo y lo volvemos a revisar.
    </AuthHeading>
    <Notice title="Motivo del rechazo" className="mb-10">El RFC no coincide con la razón social.</Notice>
    <RejectedCompanyForm />
  </>
);
