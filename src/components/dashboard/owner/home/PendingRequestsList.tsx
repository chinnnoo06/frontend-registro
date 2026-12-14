import { Link } from 'react-router';
import type { TCorrection } from '@/types/correction';
import { CorrectionChange } from '../../corrections/CorrectionChange';
import { CORRECTION_KIND } from '../../corrections/correctionLabels';
import { PUNCH_TYPE } from '../../punches/punchLabels';
import { Avatar } from '../../ui/Avatar';
import { EmptyState } from '../../ui/EmptyState';

type TPendingRequestsListProps = {
  requests: TCorrection[];
};

// Solicitudes de corrección pendientes (como «Recent Sales» de la referencia).
export const PendingRequestsList = ({ requests }: TPendingRequestsListProps) => {
  if (!requests.length) return <EmptyState title="Nada pendiente">Cuando alguien pida una corrección, aparecerá aquí.</EmptyState>;

  return (
    <ul className="space-y-6">
      {requests.map((request) => (
        <li key={request.id}>
          <Link to="/empresa/correcciones" className="-mx-2 flex items-center gap-4 rounded-md px-2 py-1 transition-colors hover:bg-muted/60">
            <Avatar initials={request.workerInitials} />
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2">
              <div className="min-w-0 space-y-1">
                <p className="truncate text-sm leading-none font-medium">{request.workerName}</p>
                <p className="truncate text-sm text-muted-foreground">{CORRECTION_KIND[request.kind]} · {PUNCH_TYPE[request.punchType]} del {request.date}</p>
              </div>
              <CorrectionChange correction={request} />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};
