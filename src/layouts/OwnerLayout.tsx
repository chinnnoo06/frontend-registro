import { useState } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';
import { Sidebar } from '@/components/dashboard/layout/Sidebar';
import { TopBar } from '@/components/dashboard/layout/TopBar';
import { UserMenu } from '@/components/dashboard/layout/UserMenu';
import { OWNER_NAV } from '@/components/dashboard/layout/navigation';
import { TermsUpdateModal } from '@/components/dashboard/legal/TermsUpdateModal';
import { PlanSidebarCard } from '@/components/dashboard/service/PlanSidebarCard';
import { ServiceBanner } from '@/components/dashboard/service/ServiceBanner';
import type { TOwnerOutletContext, TServiceBannerState } from '@/types/layout';
import { COMPANY, OWNER } from '@/utils/data/company';
import { OWNER_NOTIFICATIONS } from '@/utils/data/notifications';

// Estados de ejemplo del panel (?servicio=gracia | vencido, ?aviso-nuevo=1). Por defecto, el servicio está por vencer.
const SERVICE_STATES: Record<string, TServiceBannerState> = { gracia: 'grace', vencido: 'expired' };

export const OwnerLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [params] = useSearchParams();
  const [termsAccepted, setTermsAccepted] = useState(false);

  const service = SERVICE_STATES[params.get('servicio') ?? ''] ?? 'expiring';
  const context: TOwnerOutletContext = { readOnly: service === 'expired' };

  return (
    <div className="flex min-h-dvh bg-paper font-fira text-ink">
      <Sidebar
        groups={OWNER_NAV}
        homeHref="/empresa/inicio"
        context={{ initials: COMPANY.initials, title: COMPANY.tradeName, subtitle: COMPANY.industry }}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        footer={
          <>
            <PlanSidebarCard />
            <UserMenu name={OWNER.name} detail="Dueña" initials={OWNER.initials} profileHref="/empresa/perfil" logoutHref="/iniciar-sesion" />
          </>
        }
      />
      <div className="min-w-0 flex-1">
        <TopBar
          groups={OWNER_NAV}
          section="Panel"
          homeHref="/empresa/inicio"
          onOpenMenu={() => setMenuOpen(true)}
          notifications={{ href: '/empresa/notificaciones', unread: OWNER_NOTIFICATIONS.filter((notification) => !notification.read).length }}
        />
        <ServiceBanner state={service} />
        <main>
          <Outlet context={context} />
        </main>
      </div>
      <TermsUpdateModal open={params.get('aviso-nuevo') === '1' && !termsAccepted} onAccept={() => setTermsAccepted(true)} />
      <PreviewMenu />
    </div>
  );
};
