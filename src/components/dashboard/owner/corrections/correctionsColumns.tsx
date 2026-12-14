import type { ColumnDef } from '@tanstack/react-table';
import type { TCorrection } from '@/types/correction';
import { CorrectionChange } from '../../corrections/CorrectionChange';
import { CORRECTION_KIND, CORRECTION_STATUS } from '../../corrections/correctionLabels';
import { DataTableColumnHeader } from '../../data-table/column-header';
import { PUNCH_TYPE } from '../../punches/punchLabels';
import { Button } from '../../ui/shadcn/button';
import { StatusBadge } from '../../ui/StatusBadge';
import { WorkerIdentity } from '../../workers/WorkerIdentity';

type TCorrectionActions = {
  readOnly: boolean;
  onApprove: (correction: TCorrection) => void;
  onReject: (correction: TCorrection) => void;
};

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

// Columnas de la bandeja de correcciones: trabajador, tipo y marca, hora, motivo, estado y acciones.
export const getCorrectionsColumns = ({ readOnly, onApprove, onReject }: TCorrectionActions): ColumnDef<TCorrection>[] => [
  {
    accessorKey: 'workerName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => (
      <WorkerIdentity
        name={row.original.workerName}
        initials={row.original.workerInitials}
        detail={row.original.origin === 'owner' ? `Corrección tuya · ${row.original.sentAt}` : `Solicitud · ${row.original.sentAt}`}
      />
    ),
    enableHiding: false,
  },
  {
    id: 'kind',
    accessorFn: (correction) => CORRECTION_KIND[correction.kind],
    header: ({ column }) => <DataTableColumnHeader column={column} title="Tipo" />,
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{CORRECTION_KIND[row.original.kind]}</p>
        <p className="text-xs text-muted-foreground">{row.original.kind === 'add-workday' ? 'Jornada' : PUNCH_TYPE[row.original.punchType]} del {row.original.date}</p>
      </div>
    ),
    filterFn: filterIn,
    meta: { title: 'Tipo' },
  },
  {
    id: 'change',
    header: 'Hora',
    cell: ({ row }) => <CorrectionChange correction={row.original} />,
    meta: { title: 'Hora' },
  },
  {
    accessorKey: 'reason',
    header: 'Motivo y nota',
    cell: ({ row }) => (
      <div className="min-w-56 whitespace-normal">
        <p>{row.original.reason}</p>
        {row.original.note && <p className="text-xs text-muted-foreground">«{row.original.note}»</p>}
        {row.original.answer && (
          <p className="mt-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Respuesta:</span> {row.original.answer}
          </p>
        )}
      </div>
    ),
    enableSorting: false,
    meta: { title: 'Motivo', className: 'max-lg:hidden' },
  },
  {
    id: 'status',
    accessorFn: (correction) => CORRECTION_STATUS[correction.status].label,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <StatusBadge tone={CORRECTION_STATUS[row.original.status].tone}>{CORRECTION_STATUS[row.original.status].label}</StatusBadge>,
    filterFn: filterIn,
    meta: { title: 'Estado' },
  },
  {
    id: 'actions',
    cell: ({ row }) =>
      row.original.status === 'pending' ? (
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="ghost" disabled={readOnly} onClick={() => onReject(row.original)}>Rechazar</Button>
          <Button size="sm" variant="outline" disabled={readOnly} onClick={() => onApprove(row.original)}>Aprobar</Button>
        </div>
      ) : null,
    meta: { className: 'text-end' },
  },
];
