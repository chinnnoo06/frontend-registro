import type { TCorrection } from '@/types/correction';
import { CorrectionChange } from '../../corrections/CorrectionChange';
import { CORRECTION_KIND } from '../../corrections/correctionLabels';
import { PUNCH_TYPE } from '../../punches/punchLabels';
import { StatusBadge } from '../../ui/StatusBadge';

type TPendingRequestsListProps = {
  requests: TCorrection[];
};

// Solicitudes de corrección pendientes (lo que cuenta en «Por aceptar»).
export const PendingRequestsList = ({ requests }: TPendingRequestsListProps) => (
  <ul>
    {requests.map((request) => (
      <li key={request.id} className="flex items-start justify-between gap-2.5 border-b border-border px-5 py-2.5 last:border-0">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink lg:text-sm">{request.workerName}</p>
          <p className="text-xs text-lead lg:text-xs">{CORRECTION_KIND[request.kind]} · {PUNCH_TYPE[request.punchType]} del {request.date}</p>
          <CorrectionChange correction={request} />
        </div>
        <StatusBadge tone="alert">Pendiente</StatusBadge>
      </li>
    ))}
  </ul>
);
