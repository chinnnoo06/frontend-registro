import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { ContactCard } from '@/components/dashboard/company-status/ContactCard';
import { ReviewTimeline } from '@/components/dashboard/company-status/ReviewTimeline';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';

// /empresa/en-revision — reemplaza todo el panel mientras la empresa está pendiente.
export const InReviewPage = () => (
  <>
    <AuthHeading title="Estamos revisando tus datos" before={<StatusBadge tone="muted" className="mb-5">En revisión</StatusBadge>}>
      <strong className="font-semibold text-foreground">Fletes Rápidos Querétaro</strong> quedó registrada. En cuanto revisemos tus datos te avisamos por correo a{' '}
      <span className="font-semibold text-foreground">gerencia@fletesrapidos.mx</span>.
    </AuthHeading>
    <ReviewTimeline />
    <ContactCard title="¿Tienes prisa o algo cambió?" text="Escríbenos y lo revisamos contigo. Respondemos de lunes a sábado, de 9:00 a 19:00." />
  </>
);
