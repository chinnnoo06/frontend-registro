import { useState } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { HiOutlineBell, HiOutlineCheckBadge, HiOutlineCreditCard, HiOutlineSparkles, HiOutlineUserCircle } from 'react-icons/hi2';
import { DashboardShell } from '@/components/dashboard/layout/DashboardShell';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';
import { OWNER_NAV } from '@/components/dashboard/layout/navigation';
import { TermsUpdateModal } from '@/components/dashboard/legal/TermsUpdateModal';
import { PlanSidebarCard } from '@/components/dashboard/service/PlanSidebarCard';
import { ServiceBanner } from '@/components/dashboard/service/ServiceBanner';
import { useDashboardFont } from '@/hooks/useDashboardFont';
import type { TOwnerOutletContext, TServiceBannerState } from '@/types/layout';
import type { TSessionUser } from '@/types/navigation';
import { COMPANY, OWNER } from '@/utils/data/company';
import { WORKERS } from '@/utils/data/workers';

// Estados de ejemplo del panel (?servicio=gracia | vencido, ?aviso-nuevo=1). Por defecto, el servicio está por vencer.
const SERVICE_STATES: Record<string, TServiceBannerState> = { gracia: 'grace', vencido: 'expired' };

const USER: TSessionUser = {
  name: OWNER.name,
  email: OWNER.email,
  initials: OWNER.initials,
  highlight: { title: 'Mejorar mi plan', url: '/empresa/plan', icon: HiOutlineSparkles },
  links: [
    { title: 'Perfil', url: '/empresa/perfil', icon: HiOutlineUserCircle },
    { title: 'Cuenta', url: '/empresa/perfil/cuenta', icon: HiOutlineCheckBadge },
    { title: 'Plan', url: '/empresa/plan', icon: HiOutlineCreditCard },
    { title: 'Notificaciones', url: '/empresa/notificaciones', icon: HiOutlineBell },
  ],
  logoutUrl: '/iniciar-sesion',
};

const PEOPLE = WORKERS.filter((worker) => worker.status === 'active').map((worker) => ({
  name: worker.name,
  detail: worker.position,
  url: `/empresa/trabajadores/${worker.id}`,
}));

export const OwnerLayout = () => {
  useDashboardFont();
  const [params] = useSearchParams();
  const [termsAccepted, setTermsAccepted] = useState(false);

  const service = SERVICE_STATES[params.get('servicio') ?? ''] ?? 'expiring';
  const context: TOwnerOutletContext = { readOnly: service === 'expired' };

  return (
    <>
      <DashboardShell
        nav={OWNER_NAV}
        context={{
          name: COMPANY.tradeName,
          detail: `${COMPANY.industry} · Plan Pyme`,
          initials: COMPANY.initials,
          links: [
            { title: 'Datos de la empresa', url: '/empresa/datos' },
            { title: 'Semana laboral', url: '/empresa/datos/semana' },
            { title: 'Plan', url: '/empresa/plan' },
          ],
        }}
        user={USER}
        people={PEOPLE}
        sidebarFooter={<PlanSidebarCard />}
        banner={<ServiceBanner state={service} />}
      >
        <Outlet context={context} />
      </DashboardShell>
      <TermsUpdateModal open={params.get('aviso-nuevo') === '1' && !termsAccepted} onAccept={() => setTermsAccepted(true)} />
      <PreviewMenu />
    </>
  );
};
