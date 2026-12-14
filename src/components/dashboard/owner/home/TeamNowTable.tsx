import type { TWorker } from '@/types/worker';
import type { TWarning } from '@/types/warning';
import { ProgressBar } from '../../ui/ProgressBar';
import { StatusBadge } from '../../ui/StatusBadge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';
import { WorkerIdentity } from '../../workers/WorkerIdentity';
import { PUNCH_FLAG, WORK_STATE } from '../../workers/workerLabels';

type TTeamNowTableProps = {
  workers: TWorker[];
  warnings: TWarning[];
};

const toMinutes = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};

// Panel «ahora»: por trabajador, su estado, desde qué hora, horas de hoy contra su límite, avisos y marca.
export const TeamNowTable = ({ workers, warnings }: TTeamNowTableProps) => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell>Trabajador</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
        <TableHeaderCell>Desde</TableHeaderCell>
        <TableHeaderCell className="w-56">Horas de hoy</TableHeaderCell>
        <TableHeaderCell>Avisos</TableHeaderCell>
        <TableHeaderCell>Marca</TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      {workers.map((worker) => {
        const ownWarnings = warnings.filter((warning) => warning.workerName === worker.name);
        const progress = (toMinutes(worker.now.hoursToday) / toMinutes(worker.now.dailyLimit)) * 100;
        return (
          <TableRow key={worker.id}>
            <TableCell>
              <WorkerIdentity name={worker.name} initials={worker.initials} detail={worker.position} href={`/empresa/trabajadores/${worker.id}`} />
            </TableCell>
            <TableCell>
              <StatusBadge tone={WORK_STATE[worker.now.state].tone}>{WORK_STATE[worker.now.state].label}</StatusBadge>
            </TableCell>
            <TableCell className={worker.now.since ? '' : 'text-muted-foreground'}>{worker.now.since ?? '—'}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <ProgressBar value={progress} tone={progress >= 85 ? 'alert' : 'ink'} label={`Horas de hoy de ${worker.name}`} className="flex-1" />
                <span className="cifra w-20 text-end text-xs">
                  <span className="font-medium">{worker.now.hoursToday}</span>
                  <span className="text-muted-foreground"> / {worker.now.dailyLimit}</span>
                </span>
              </div>
            </TableCell>
            <TableCell wrap className="min-w-48">
              {ownWarnings.length ? (
                <span className="text-xs font-medium text-alert">{ownWarnings.map((warning) => warning.title).join(' · ')}</span>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>
              {worker.now.flag ? <StatusBadge tone={PUNCH_FLAG[worker.now.flag].tone}>{PUNCH_FLAG[worker.now.flag].label}</StatusBadge> : <span className="text-muted-foreground">—</span>}
            </TableCell>
          </TableRow>
        );
      })}
    </tbody>
  </Table>
);
