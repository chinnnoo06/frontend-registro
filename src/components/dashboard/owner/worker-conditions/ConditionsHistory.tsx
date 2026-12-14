import { CONDITION_PERIODS } from '@/utils/data/workers';
import { StatusBadge } from '../../ui/StatusBadge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';

// Historial de periodos de embarazo y lactancia.
export const ConditionsHistory = () => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Condición</TableHeaderCell>
        <TableHeaderCell>Inicio</TableHeaderCell>
        <TableHeaderCell>Fin</TableHeaderCell>
        <TableHeaderCell>Nota</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      {CONDITION_PERIODS.map((period) => (
        <TableRow key={period.id}>
          <TableCell className="font-semibold">{period.type}</TableCell>
          <TableCell>{period.start}</TableCell>
          <TableCell className={period.end ? '' : 'text-muted-foreground'}>{period.end ?? '—'}</TableCell>
          <TableCell wrap className="text-muted-foreground">{period.note || '—'}</TableCell>
          <TableCell>{period.end ? <StatusBadge tone="muted">Terminada</StatusBadge> : <StatusBadge tone="alert">Vigente</StatusBadge>}</TableCell>
        </TableRow>
      ))}
    </tbody>
  </Table>
);
