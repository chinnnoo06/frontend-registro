import type { TWeekDay } from '@/types/punch';
import { StatusBadge } from '../ui/StatusBadge';
import { Table } from '../ui/table/Table';
import { TableCell } from '../ui/table/TableCell';
import { TableHeaderCell } from '../ui/table/TableHeaderCell';
import { TableRow } from '../ui/table/TableRow';

type TWeekTableProps = {
  days: TWeekDay[];
  totals: { ordinary: string; double: string; triple: string; breaks: string; worked: string };
  limits?: { ordinary: string; double: string };
};

// Tabla día por día de la semana de un trabajador, con totales contra los topes.
export const WeekTable = ({ days, totals, limits }: TWeekTableProps) => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Día</TableHeaderCell>
        <TableHeaderCell>Jornada</TableHeaderCell>
        <TableHeaderCell align="end">Trabajadas</TableHeaderCell>
        <TableHeaderCell align="end">Ordinarias</TableHeaderCell>
        <TableHeaderCell align="end">Extra dobles</TableHeaderCell>
        <TableHeaderCell align="end">Extra triples</TableHeaderCell>
        <TableHeaderCell align="end">Descansos</TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      {days.map((day) => (
        <TableRow key={day.date}>
          <TableCell>
            <span className="font-semibold text-ink">{day.day}</span> <span className="text-lead">{day.date}</span>
            {day.isRestDay && <span className="ms-2.5 text-xs text-lead lg:text-xs">Descanso</span>}
          </TableCell>
          <TableCell>
            {day.toReview ? <StatusBadge tone="alert">A revisar</StatusBadge> : <span className="text-lead">{day.dayType}</span>}
          </TableCell>
          <TableCell align="end" className="font-semibold">{day.worked}</TableCell>
          <TableCell align="end">{day.ordinary}</TableCell>
          <TableCell align="end" className={day.double !== '0:00' && day.double !== '—' ? 'font-semibold' : 'text-lead'}>{day.double}</TableCell>
          <TableCell align="end" className={day.triple !== '0:00' && day.triple !== '—' ? 'font-semibold text-alert' : 'text-lead'}>{day.triple}</TableCell>
          <TableCell align="end" className="text-lead">{day.breaks}</TableCell>
        </TableRow>
      ))}
    </tbody>
    <tfoot>
      <tr className="bg-paper font-semibold">
        <td className="px-5 py-2.5" colSpan={2}>Total de la semana</td>
        <td className="px-5 py-2.5 text-end">{totals.worked}</td>
        <td className="px-5 py-2.5 text-end">{totals.ordinary}{limits && <span className="font-normal text-lead"> / {limits.ordinary}</span>}</td>
        <td className="px-5 py-2.5 text-end">{totals.double}{limits && <span className="font-normal text-lead"> / {limits.double}</span>}</td>
        <td className="px-5 py-2.5 text-end">{totals.triple}</td>
        <td className="px-5 py-2.5 text-end">{totals.breaks}</td>
      </tr>
    </tfoot>
  </Table>
);
