import { useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router';
import { HiOutlineUserPlus } from 'react-icons/hi2';
import { toast } from 'sonner';
import { DataTable } from '@/components/dashboard/data-table/DataTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { WorkersBulkActions } from '@/components/dashboard/owner/workers/WorkersBulkActions';
import { getWorkersColumns } from '@/components/dashboard/owner/workers/workersColumns';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { ActivationLinkModal } from '@/components/dashboard/workers/ActivationLinkModal';
import { DeactivateWorkerModal } from '@/components/dashboard/workers/DeactivateWorkerModal';
import { WorkerDialog } from '@/components/dashboard/workers/WorkerDialog';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TWorker } from '@/types/worker';
import { PLAN } from '@/utils/data/company';
import { WORKERS } from '@/utils/data/workers';

type TWorkersPageProps = {
  /** Diálogo abierto por la ruta: /trabajadores/nuevo o /trabajadores/:id/editar (desde la lista). */
  dialog?: { mode: 'new' } | { mode: 'edit'; worker: TWorker };
};

// /empresa/trabajadores
export const WorkersPage = ({ dialog }: TWorkersPageProps) => {
  const loading = useDemoLoading();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const navigate = useNavigate();
  const [resetWorker, setResetWorker] = useState<TWorker | null>(null);
  const [deactivateWorker, setDeactivateWorker] = useState<TWorker | null>(null);
  const [createdLink, setCreatedLink] = useState(false);

  const closeDialog = () => navigate('/empresa/trabajadores');

  const columns = useMemo(
    () =>
      getWorkersColumns({
        readOnly,
        onEdit: (worker) => navigate(`/empresa/trabajadores/${worker.id}/editar`, { state: { from: 'list' } }),
        onResetAccess: setResetWorker,
        onDeactivate: setDeactivateWorker,
        onReactivate: (worker) => toast.success(`${worker.name} está activo otra vez`),
      }),
    [readOnly, navigate],
  );

  return (
    <>
      <PageHeader
        title="Trabajadores"
        description={`${PLAN.activeWorkers} activos de ${PLAN.workerLimit} que permite tu plan ${PLAN.name}.`}
        actions={
          <Button disabled={readOnly} onClick={() => navigate('/empresa/trabajadores/nuevo')}>
            Dar de alta <HiOutlineUserPlus size={18} />
          </Button>
        }
      />
      <PageContent>
        {loading ? (
          <TableSkeleton />
        ) : (
        <DataTable
          data={WORKERS}
          columns={columns}
          searchKey="name"
          searchPlaceholder="Buscar por nombre…"
          initialFilters={[{ id: 'status', value: ['Activo'] }]}
          filters={[
            { columnId: 'status', title: 'Estado', options: [{ label: 'Activo', value: 'Activo' }, { label: 'De baja', value: 'De baja' }] },
            { columnId: 'account', title: 'Cuenta', options: [{ label: 'Activada', value: 'Activada' }, { label: 'Sin activar', value: 'Sin activar' }] },
          ]}
          enableRowSelection
          bulkActions={(table) => <WorkersBulkActions table={table} />}
          emptyText="No encontramos a nadie. Revisa el nombre o cambia el filtro."
        />
        )}
      </PageContent>

      <WorkerDialog
        key={dialog?.mode === 'edit' ? dialog.worker.id : 'new'}
        open={Boolean(dialog)}
        onOpenChange={(open) => !open && closeDialog()}
        worker={dialog?.mode === 'edit' ? dialog.worker : undefined}
        readOnly={readOnly}
        onCreated={() => setCreatedLink(true)}
      />
      <ActivationLinkModal
        open={createdLink}
        onClose={() => setCreatedLink(false)}
        title="Listo, ya está dado de alta"
        workerName="el trabajador"
        scheduleWarnings={['Su horario de 22:00 a 05:00 es nocturno: la jornada ordinaria es de 7 horas y lo demás cuenta como extra.']}
      />
      <ActivationLinkModal open={Boolean(resetWorker)} onClose={() => setResetWorker(null)} title="Enlace nuevo de acceso" workerName={resetWorker?.name ?? ''} />
      <DeactivateWorkerModal worker={deactivateWorker} onClose={() => setDeactivateWorker(null)} />
    </>
  );
};
