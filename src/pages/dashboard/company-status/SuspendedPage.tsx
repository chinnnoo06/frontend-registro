import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { ContactCard } from '@/components/dashboard/company-status/ContactCard';
import { Notice } from '@/components/dashboard/ui/Notice';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';

// /empresa/suspendida — muestra el motivo y cómo contactar.
export const SuspendedPage = () => (
  <>
    <AuthHeading title="Tu empresa está suspendida" before={<StatusBadge tone="ink" className="mb-5">Suspendida</StatusBadge>}>
      Mientras esté suspendida, ni tú ni tu gente pueden usar Jormenda. Tus registros se conservan completos.
    </AuthHeading>
    <Notice title="Motivo de la suspensión">Falta el pago del periodo que venció el 15 de enero.</Notice>
    <ContactCard title="Para reactivarla" text="Escríbenos por WhatsApp. En cuanto quede resuelto, la reactivamos el mismo día." />
  </>
);
