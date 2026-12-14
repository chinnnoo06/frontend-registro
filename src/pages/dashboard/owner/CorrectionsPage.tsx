import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { ApproveCorrectionModal } from '@/components/dashboard/corrections/ApproveCorrectionModal';
import { CORRECTION_STATUS } from '@/components/dashboard/corrections/correctionLabels';
import { RejectCorrectionModal } from '@/components/dashboard/corrections/RejectCorrectionModal';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { CorrectionsTable } from '@/components/dashboard/owner/corrections/CorrectionsTable';
import { PickWorkerModal } from '@/components/dashboard/owner/corrections/PickWorkerModal';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { SegmentedControl } from '@/components/dashboard/ui/SegmentedControl';
import type { TCorrection, TCorrectionStatus } from '@/types/correction';
import type { TOwnerOutletContext } from '@/types/layout';
import { CORRECTIONS } from '@/utils/data/corrections';

const FILTERS: TCorrectionStatus[] = ['pending', 'approved', 'rejected', 'awaiting', 'accepted', 'disputed'];

// /empresa/correcciones — bandeja con filtro por estado.
export const CorrectionsPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [status, setStatus] = useState<TCorrectionStatus>('pending');
  const [approving, setApproving] = useState<TCorrection | null>(null);
  const [rejecting, setRejecting] = useState<TCorrection | null>(null);
  const [picking, setPicking] = useState(false);
  const corrections = CORRECTIONS.filter((correction) => correction.status === status);

  return (
    <>
      <PageHeader
        title="Correcciones"
        description="Las solicitudes de tu gente y las correcciones que tú hiciste."
        actions={
          <ActionButton variant="outline" disabled={readOnly} onClick={() => setPicking(true)}>
            <HiOutlinePencilSquare className={BUTTON_ICON} aria-hidden /> Corregir un registro
          </ActionButton>
        }
      />
      <PageContent>
        <Card flush>
          <div className="p-5">
            <SegmentedControl
              label="Filtrar por estado"
              value={status}
              onChange={setStatus}
              options={FILTERS.map((value) => ({ value, label: CORRECTION_STATUS[value].label, count: CORRECTIONS.filter((correction) => correction.status === value).length }))}
            />
          </div>
          {corrections.length ? (
            <CorrectionsTable corrections={corrections} readOnly={readOnly} onApprove={setApproving} onReject={setRejecting} />
          ) : (
            <EmptyState title="No hay correcciones en este estado" />
          )}
        </Card>
      </PageContent>
      <ApproveCorrectionModal correction={approving} onClose={() => setApproving(null)} />
      <RejectCorrectionModal correction={rejecting} onClose={() => setRejecting(null)} />
      <PickWorkerModal open={picking} onClose={() => setPicking(false)} />
    </>
  );
};
