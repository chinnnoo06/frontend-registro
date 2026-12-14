import { useState } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';
import { WorkerBottomNav } from '@/components/dashboard/layout/WorkerBottomNav';
import { WorkerHeader } from '@/components/dashboard/layout/WorkerHeader';
import { TermsUpdateModal } from '@/components/dashboard/legal/TermsUpdateModal';
import type { TWorkerAppState, TWorkerOutletContext } from '@/types/layout';
import { COMPANY } from '@/utils/data/company';
import { WORKER_NOTIFICATIONS } from '@/utils/data/notifications';

const APP_STATES: Record<string, TWorkerAppState> = { suspendida: 'suspended', vencido: 'expired', 'sin-conexion': 'offline' };

// App del trabajador: pensada primero para celular; en escritorio se ve como una columna centrada.
export const WorkerLayout = () => {
  const [params] = useSearchParams();
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const context: TWorkerOutletContext = { appState: APP_STATES[params.get('estado') ?? ''] ?? 'normal' };

  return (
    <div className="min-h-dvh bg-bone font-fira text-ink md:bg-radial-[at_50%_0%] md:from-red-stamp/15 md:via-bone md:to-bone">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-paper md:border-x md:border-border">
        <WorkerHeader name="Héctor Arriaga" company={COMPANY.tradeName} unread={WORKER_NOTIFICATIONS.filter((notification) => !notification.read).length} />
        <main className="flex-1 px-5 pt-5 pb-30">
          <Outlet context={context} />
        </main>
        <WorkerBottomNav />
      </div>
      <TermsUpdateModal open={params.get('aviso-nuevo') === '1' && !privacyAccepted} onAccept={() => setPrivacyAccepted(true)} includeTerms={false} />
      <PreviewMenu />
    </div>
  );
};
