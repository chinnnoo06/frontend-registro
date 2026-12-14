import type { ReactNode } from 'react';
import type { TServicePeriod } from '@/types/company';
import { StatusBadge } from '../../ui/StatusBadge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';

type TServicePeriodsTableProps = {
  periods: TServicePeriod[];
  /** El admin ve también la nota y puede editarla. */
  renderActions?: (period: TServicePeriod) => ReactNode;
  showNote?: boolean;
};

const STATUS_TONE = { Vigente: 'active', Concluido: 'muted', Anulado: 'ink' } as const;

// Historial de periodos de servicio (dueño y admin). Los anulados van tachados.
export const ServicePeriodsTable = ({ periods, renderActions, showNote = false }: TServicePeriodsTableProps) => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Plan</TableHeaderCell>
        <TableHeaderCell>Tipo</TableHeaderCell>
        <TableHeaderCell>Periodo</TableHeaderCell>
        <TableHeaderCell align="end">Meses</TableHeaderCell>
        <TableHeaderCell align="end">Monto</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
        {showNote && <TableHeaderCell>Nota</TableHeaderCell>}
        {renderActions && <TableHeaderCell><span className="sr-only">Acciones</span></TableHeaderCell>}
      </tr>
    </thead>
    <tbody>
      {periods.map((period) => {
        const voided = period.status === 'Anulado';
        return (
          <TableRow key={period.id} className={voided ? 'text-muted-foreground' : ''}>
            <TableCell className={`font-medium ${voided ? 'line-through' : ''}`}>{period.plan}</TableCell>
            <TableCell>{period.kind}</TableCell>
            <TableCell className={voided ? 'line-through' : ''}>{period.start} – {period.end}</TableCell>
            <TableCell align="end">{period.months}</TableCell>
            <TableCell align="end" className={voided ? 'line-through' : ''}>{period.amount}</TableCell>
            <TableCell><StatusBadge tone={STATUS_TONE[period.status]}>{period.status}</StatusBadge></TableCell>
            {showNote && <TableCell wrap className="min-w-48 text-muted-foreground">{period.note ?? '—'}</TableCell>}
            {renderActions && <TableCell align="end">{renderActions(period)}</TableCell>}
          </TableRow>
        );
      })}
    </tbody>
  </Table>
);
