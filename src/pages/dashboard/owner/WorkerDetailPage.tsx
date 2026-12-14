import { useOutletContext, useParams } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { WorkerDataCard } from '@/components/dashboard/owner/worker-detail/WorkerDataCard';
import { WorkerDetailShell } from '@/components/dashboard/owner/worker-detail/WorkerDetailShell';
import { WorkerStatusCard } from '@/components/dashboard/owner/worker-detail/WorkerStatusCard';
import type { TOwnerOutletContext } from '@/types/layout';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';

// /empresa/trabajadores/:workerId
export const WorkerDetailPage = () => {
  const { workerId } = useParams();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  return (
    <WorkerDetailShell worker={worker}>
      <PageContent className="grid gap-5 space-y-0! lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
        <WorkerDataCard worker={worker} />
        <WorkerStatusCard worker={worker} readOnly={readOnly} />
      </PageContent>
    </WorkerDetailShell>
  );
};
