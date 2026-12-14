import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { HiOutlineUserPlus } from 'react-icons/hi2';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { WorkersTable } from '@/components/dashboard/owner/workers/WorkersTable';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { SearchInput } from '@/components/dashboard/ui/SearchInput';
import { SegmentedControl } from '@/components/dashboard/ui/SegmentedControl';
import { ActivationLinkModal } from '@/components/dashboard/workers/ActivationLinkModal';
import { DeactivateWorkerModal } from '@/components/dashboard/workers/DeactivateWorkerModal';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TWorker } from '@/types/worker';
import { PLAN } from '@/utils/data/company';
import { WORKERS } from '@/utils/data/workers';

type TFilter = 'active' | 'inactive' | 'all';

// /empresa/trabajadores
export const WorkersPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [filter, setFilter] = useState<TFilter>('active');
  const [search, setSearch] = useState('');
  const [resetWorker, setResetWorker] = useState<TWorker | null>(null);
  const [deactivateWorker, setDeactivateWorker] = useState<TWorker | null>(null);

  const workers = WORKERS.filter((worker) => filter === 'all' || worker.status === filter).filter((worker) =>
    worker.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <>
      <PageHeader
        title="Trabajadores"
        description={`${PLAN.activeWorkers} activos de ${PLAN.workerLimit} que permite tu plan ${PLAN.name}.`}
        actions={
          readOnly ? (
            <ActionButton disabled><HiOutlineUserPlus className={BUTTON_ICON} aria-hidden /> Dar de alta</ActionButton>
          ) : (
            <LinkButton href="/empresa/trabajadores/nuevo"><HiOutlineUserPlus className={BUTTON_ICON} aria-hidden /> Dar de alta</LinkButton>
          )
        }
      />
      <PageContent>
        <Card flush>
          <div className="flex flex-col gap-2.5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <SegmentedControl
              label="Filtrar trabajadores"
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'active', label: 'Activos', count: WORKERS.filter((worker) => worker.status === 'active').length },
                { value: 'inactive', label: 'De baja', count: WORKERS.filter((worker) => worker.status === 'inactive').length },
                { value: 'all', label: 'Todos', count: WORKERS.length },
              ]}
            />
            <SearchInput label="Buscar trabajador" placeholder="Buscar por nombre" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
          {workers.length ? (
            <>
              <WorkersTable workers={workers} readOnly={readOnly} onResetAccess={setResetWorker} onDeactivate={setDeactivateWorker} />
              <div className="flex justify-center border-t border-border p-5">
                <ActionButton variant="outline">Cargar más</ActionButton>
              </div>
            </>
          ) : (
            <EmptyState title="No encontramos a nadie">Revisa el nombre o cambia el filtro.</EmptyState>
          )}
        </Card>
      </PageContent>
      <ActivationLinkModal open={Boolean(resetWorker)} onClose={() => setResetWorker(null)} title="Enlace nuevo de acceso" workerName={resetWorker?.name ?? ''} />
      <DeactivateWorkerModal worker={deactivateWorker} onClose={() => setDeactivateWorker(null)} />
    </>
  );
};
