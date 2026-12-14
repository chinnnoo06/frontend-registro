import { WEEKLY_CUT } from '@/utils/data/weeklyCut';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';
import { WorkerIdentity } from '../../workers/WorkerIdentity';

type TWeeklyCutTableProps = {
  readOnly: boolean;
  /** Valor de «Usar el mismo para todos». */
  sameWage?: string;
};

// Horas de cada trabajador en la semana y su salario diario (prellenado con el de la semana anterior).
export const WeeklyCutTable = ({ readOnly, sameWage }: TWeeklyCutTableProps) => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Trabajador</TableHeaderCell>
        <TableHeaderCell align="end">Ordinarias</TableHeaderCell>
        <TableHeaderCell align="end">Dobles</TableHeaderCell>
        <TableHeaderCell align="end">Triples</TableHeaderCell>
        <TableHeaderCell align="end">Descansos</TableHeaderCell>
        <TableHeaderCell className="w-48">Salario diario ordinario (sin horas extra)</TableHeaderCell>
        <TableHeaderCell align="end">Pago estimado</TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      {WEEKLY_CUT.map((row) => {
        const wage = sameWage || row.wage;
        return (
          <TableRow key={row.id}>
            <TableCell>
              <WorkerIdentity name={row.name} initials={row.initials} href={`/empresa/trabajadores/${row.id}/semana`} />
            </TableCell>
            <TableCell align="end" className="font-semibold">{row.ordinary}</TableCell>
            <TableCell align="end" className={row.double === '0:00' ? 'text-muted-foreground' : 'font-semibold'}>{row.double}</TableCell>
            <TableCell align="end" className="text-muted-foreground">{row.triple}</TableCell>
            <TableCell align="end" className="text-muted-foreground">{row.breaks}</TableCell>
            <TableCell>
              <label className={`flex h-9 items-center gap-1 rounded-lg border px-2.5 focus-within:border-ink ${wage ? 'border-border bg-card' : 'border-alert/50 bg-alert/6'}`}>
                <span className="text-muted-foreground">$</span>
                <span className="sr-only">Salario diario de {row.name}</span>
                <input key={wage} defaultValue={wage} placeholder="Falta capturar" inputMode="decimal" disabled={readOnly} className="w-full min-w-0 bg-transparent text-sm tabular-nums outline-none placeholder:text-alert" />
              </label>
            </TableCell>
            <TableCell align="end" className={row.estimate && wage ? 'font-semibold' : 'text-muted-foreground'}>{wage ? row.estimate || 'Al guardar' : '—'}</TableCell>
          </TableRow>
        );
      })}
    </tbody>
  </Table>
);
