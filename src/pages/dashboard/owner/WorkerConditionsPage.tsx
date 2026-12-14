import { useState } from 'react';
import { useOutletContext, useParams } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { ConditionModal } from '@/components/dashboard/owner/worker-conditions/ConditionModal';
import { ConditionsHistory } from '@/components/dashboard/owner/worker-conditions/ConditionsHistory';
import { WorkerDetailShell } from '@/components/dashboard/owner/worker-detail/WorkerDetailShell';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { Notice } from '@/components/dashboard/ui/Notice';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TConditionAction } from '@/types/worker';
import { LACTATION_OWNER_HELP } from '@/utils/data/warnings';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';

// /empresa/trabajadores/:workerId/condiciones — embarazo y lactancia.
export const WorkerConditionsPage = () => {
  const { workerId } = useParams();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [action, setAction] = useState<TConditionAction | null>(null);
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  return (
    <WorkerDetailShell worker={worker}>
      <PageContent>
        <Notice tone="neutral" title="Pausas de lactancia">{LACTATION_OWNER_HELP}</Notice>
        <Card
          title="Historial de periodos"
          flush
          action={
            <div className="flex flex-wrap gap-2.5">
              {worker.condition ? (
                <>
                  <ActionButton size="sm" variant="outline" disabled={readOnly} onClick={() => setAction('edit')}>Corregir la vigente</ActionButton>
                  <ActionButton size="sm" variant="outline" disabled={readOnly} onClick={() => setAction('end')}>Terminar la vigente</ActionButton>
                </>
              ) : (
                <ActionButton size="sm" disabled={readOnly} onClick={() => setAction('register')}>Registrar periodo</ActionButton>
              )}
            </div>
          }
        >
          <ConditionsHistory />
        </Card>
      </PageContent>
      <ConditionModal action={action} onClose={() => setAction(null)} />
    </WorkerDetailShell>
  );
};
