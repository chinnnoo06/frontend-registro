import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { ApproveCorrectionModal } from '@/components/dashboard/corrections/ApproveCorrectionModal';
import { CORRECTION_KIND, CORRECTION_STATUS } from '@/components/dashboard/corrections/correctionLabels';
import { RejectCorrectionModal } from '@/components/dashboard/corrections/RejectCorrectionModal';
import { DataTable } from '@/components/dashboard/data-table/DataTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { getCorrectionsColumns } from '@/components/dashboard/owner/corrections/correctionsColumns';
import { PickWorkerModal } from '@/components/dashboard/owner/corrections/PickWorkerModal';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TCorrection } from '@/types/correction';
import type { TOwnerOutletContext } from '@/types/layout';
import { CORRECTIONS } from '@/utils/data/corrections';

// /empresa/correcciones — bandeja con filtros por estado y tipo (arranca en «Pendiente»).
export const CorrectionsPage = () => {
  const loading = useDemoLoading();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [approving, setApproving] = useState<TCorrection | null>(null);
  const [rejecting, setRejecting] = useState<TCorrection | null>(null);
  const [picking, setPicking] = useState(false);

  const columns = useMemo(() => getCorrectionsColumns({ readOnly, onApprove: setApproving, onReject: setRejecting }), [readOnly]);

  return (
    <>
      <PageHeader
        title="Correcciones"
        description="Aprueba o rechaza lo que pide tu gente, y corrige tú un registro cuando haga falta."
        actions={
          <Button disabled={readOnly} onClick={() => setPicking(true)}>
            Corregir un registro <HiOutlinePencilSquare size={18} />
          </Button>
        }
      />
      <PageContent>
        {loading ? (
          <TableSkeleton />
        ) : (
        <DataTable
          data={CORRECTIONS}
          columns={columns}
          searchKey="workerName"
          searchPlaceholder="Buscar por trabajador…"
          initialFilters={[{ id: 'status', value: [CORRECTION_STATUS.pending.label] }]}
          filters={[
            { columnId: 'status', title: 'Estado', options: Object.values(CORRECTION_STATUS).map(({ label }) => ({ label, value: label })) },
            { columnId: 'kind', title: 'Tipo', options: Object.values(CORRECTION_KIND).map((label) => ({ label, value: label })) },
          ]}
          emptyText="No hay correcciones con estos filtros."
        />
        )}
      </PageContent>
      <ApproveCorrectionModal correction={approving} onClose={() => setApproving(null)} />
      <RejectCorrectionModal correction={rejecting} onClose={() => setRejecting(null)} />
      <PickWorkerModal open={picking} onClose={() => setPicking(false)} />
    </>
  );
};
