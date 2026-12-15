import { useState } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { HiOutlineBell, HiOutlineUser } from 'react-icons/hi2';
import { DashboardShell } from '@/components/dashboard/layout/DashboardShell';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';
import { WorkerBottomNav } from '@/components/dashboard/layout/WorkerBottomNav';
import { WORKER_NAV } from '@/components/dashboard/layout/navigation';
import { TermsUpdateModal } from '@/components/dashboard/legal/TermsUpdateModal';
import { WorkerSkeleton } from '@/components/dashboard/ui/skeletons/WorkerSkeleton';
import { useDashboardFont } from '@/hooks/useDashboardFont';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TWorkerAppState, TWorkerOutletContext } from '@/types/layout';
import { COMPANY } from '@/utils/data/company';
import { DEMO_WORKER_ID, WORKERS } from '@/utils/data/workers';

const APP_STATES: Record<string, TWorkerAppState> = { suspendida: 'suspended', vencido: 'expired', 'sin-conexion': 'offline' };

const WORKER = WORKERS.find((worker) => worker.id === DEMO_WORKER_ID)!;

// App del trabajador: en celular, barra inferior; en escritorio, la misma barra lateral que el resto del panel.
export const WorkerLayout = () => {
  useDashboardFont();
  const [params] = useSearchParams();
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const loading = useDemoLoading();
  const context: TWorkerOutletContext = { appState: APP_STATES[params.get('estado') ?? ''] ?? 'normal' };

  return (
    <>
      <DashboardShell
        nav={WORKER_NAV}
        exactUrls={['/trabajador']}
        context={{ name: COMPANY.tradeName, detail: WORKER.position, initials: COMPANY.initials }}
        user={{
          name: WORKER.name,
          email: WORKER.email ?? `@${WORKER.username}`,
          initials: WORKER.initials,
          links: [
            { title: 'Perfil', url: '/trabajador/perfil', icon: HiOutlineUser },
            { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: HiOutlineBell },
          ],
          logoutUrl: '/iniciar-sesion',
        }}
        bottomNav={<WorkerBottomNav />}
      >
        <div id="content" className="w-full px-4 py-6 @7xl/content:mx-auto @7xl/content:max-w-7xl">
          {loading ? <WorkerSkeleton /> : <Outlet context={context} />}
        </div>
      </DashboardShell>
      <TermsUpdateModal open={params.get('aviso-nuevo') === '1' && !privacyAccepted} onAccept={() => setPrivacyAccepted(true)} includeTerms={false} />
      <PreviewMenu />
    </>
  );
};
