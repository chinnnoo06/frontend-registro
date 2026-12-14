import type { ReactNode } from 'react';
import type { TPunch, TWorkday } from '@/types/punch';
import { StatusBadge } from '../ui/StatusBadge';
import { PUNCH_FLAG } from '../workers/workerLabels';
import { PUNCH_TYPE } from './punchLabels';

type TWorkdayCardProps = {
  workday: TWorkday;
  /** Acciones de cada marca (corregir, solicitar corrección, ver historial…). */
  renderPunchActions?: (punch: TPunch) => ReactNode;
  /** Acciones del día (agregar marca…). */
  footer?: ReactNode;
};

// Una jornada con todas sus marcas, incluidos los descansos, y sus estados.
export const WorkdayCard = ({ workday, renderPunchActions, footer }: TWorkdayCardProps) => (
  <section className="overflow-hidden rounded-xl border border-border bg-card">
    <header className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-paper/60 px-5 py-2.5">
      <p className="text-sm font-semibold text-foreground">{workday.dayLabel}</p>
      <p className="text-xs text-muted-foreground tabular-nums">
        <span className="font-semibold text-foreground">{workday.worked}</span> trabajadas · {workday.breaks} de descanso · {workday.dayType}
      </p>
    </header>
    <ul>
      {workday.punches.map((punch) => (
        <li key={punch.id} className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-border px-5 py-2.5 last:border-0">
          <span className="w-36 text-sm text-foreground">{PUNCH_TYPE[punch.type]}</span>
          <span className="flex items-center gap-2.5 text-sm tabular-nums">
            {punch.previousTime && <span className="text-muted-foreground line-through decoration-lead/60">{punch.previousTime}</span>}
            <span className="font-semibold text-foreground">{punch.time}</span>
            {punch.previousTime && <span className="text-xs text-muted-foreground">corregida</span>}
          </span>
          {punch.flag && <StatusBadge tone={PUNCH_FLAG[punch.flag].tone}>{PUNCH_FLAG[punch.flag].label}</StatusBadge>}
          {renderPunchActions && <span className="ms-auto flex gap-1">{renderPunchActions(punch)}</span>}
        </li>
      ))}
    </ul>
    {footer && <footer className="flex flex-wrap gap-2.5 border-t border-border px-5 py-2.5">{footer}</footer>}
  </section>
);
