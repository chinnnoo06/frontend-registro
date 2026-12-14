import type { TCorrection } from '@/types/correction';
import { CorrectionChange } from '../../corrections/CorrectionChange';
import { CORRECTION_KIND, CORRECTION_STATUS } from '../../corrections/correctionLabels';
import { PUNCH_TYPE } from '../../punches/punchLabels';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { StatusBadge } from '../../ui/StatusBadge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';
import { WorkerIdentity } from '../../workers/WorkerIdentity';

type TCorrectionsTableProps = {
  corrections: TCorrection[];
  readOnly: boolean;
  onApprove: (correction: TCorrection) => void;
  onReject: (correction: TCorrection) => void;
};

// Bandeja: trabajador, tipo, marca, hora original y pedida, motivo, nota, estado y acciones.
export const CorrectionsTable = ({ corrections, readOnly, onApprove, onReject }: TCorrectionsTableProps) => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Trabajador</TableHeaderCell>
        <TableHeaderCell>Tipo y marca</TableHeaderCell>
        <TableHeaderCell>Hora</TableHeaderCell>
        <TableHeaderCell>Motivo y nota</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
        <TableHeaderCell align="end"><span className="sr-only">Acciones</span></TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      {corrections.map((correction) => (
        <TableRow key={correction.id}>
          <TableCell>
            <WorkerIdentity name={correction.workerName} initials={correction.workerInitials} detail={correction.origin === 'owner' ? `Corrección tuya · ${correction.sentAt}` : `Solicitud · ${correction.sentAt}`} />
          </TableCell>
          <TableCell>
            <p className="font-semibold text-ink">{CORRECTION_KIND[correction.kind]}</p>
            <p className="text-xs text-lead lg:text-xs">{correction.kind === 'add-workday' ? 'Jornada' : PUNCH_TYPE[correction.punchType]} del {correction.date}</p>
          </TableCell>
          <TableCell>
            <CorrectionChange correction={correction} />
          </TableCell>
          <TableCell wrap className="min-w-56">
            <p className="text-ink">{correction.reason}</p>
            {correction.note && <p className="text-xs text-lead lg:text-xs">«{correction.note}»</p>}
            {correction.answer && <p className="mt-1 text-xs text-lead lg:text-xs"><span className="font-semibold text-ink">Respuesta:</span> {correction.answer}</p>}
          </TableCell>
          <TableCell>
            <StatusBadge tone={CORRECTION_STATUS[correction.status].tone}>{CORRECTION_STATUS[correction.status].label}</StatusBadge>
          </TableCell>
          <TableCell align="end">
            {correction.status === 'pending' && (
              <div className="flex justify-end gap-2.5">
                <ActionButton size="sm" variant="outline" disabled={readOnly} onClick={() => onReject(correction)}>Rechazar</ActionButton>
                <ActionButton size="sm" disabled={readOnly} onClick={() => onApprove(correction)}>Aprobar</ActionButton>
              </div>
            )}
          </TableCell>
        </TableRow>
      ))}
    </tbody>
  </Table>
);
