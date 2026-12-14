import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { RULES_2027, TODAY } from '@/utils/data/today';
import { MY_WARNINGS } from '@/utils/data/warnings';
import { LAST_WEEK, LAST_WEEK_TOTALS } from '@/utils/data/workdays';

const COLUMNS = [
  { key: 'ordinary', label: 'Ordinarias' },
  { key: 'double', label: 'Dobles' },
  { key: 'triple', label: 'Triples' },
  { key: 'breaks', label: 'Descansos' },
] as const;

// /trabajador/semana?semana= — solo horas, los 7 días.
export const WorkerWeekPage = () => (
  <>
    <WorkerPageTitle description="Solo horas, día por día.">Mi semana</WorkerPageTitle>
    <div className="mb-5 flex justify-center">
      <WeekNavigator label={TODAY.lastClosedWeek} />
    </div>

    <section className="mb-5 grid grid-cols-2 gap-2.5">
      <div className="rounded-xl bg-ink p-5 text-card">
        <p className="text-xs text-card/70 lg:text-xs">Trabajadas</p>
        <p className="text-2xl font-bold tabular-nums lg:text-2xl">{LAST_WEEK_TOTALS.worked}</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs text-lead lg:text-xs">Ordinarias</p>
        <p className="text-2xl font-bold text-ink tabular-nums lg:text-2xl">{LAST_WEEK_TOTALS.ordinary}<span className="text-sm font-normal text-lead lg:text-sm"> / {RULES_2027.weeklyLimit}</span></p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs text-lead lg:text-xs">Extra dobles</p>
        <p className="text-2xl font-bold text-ink tabular-nums lg:text-2xl">{LAST_WEEK_TOTALS.double}<span className="text-sm font-normal text-lead lg:text-sm"> / {RULES_2027.weeklyOvertimeCap}</span></p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs text-lead lg:text-xs">Extra triples</p>
        <p className="text-2xl font-bold text-ink tabular-nums lg:text-2xl">{LAST_WEEK_TOTALS.triple}</p>
      </div>
    </section>

    <ul className="space-y-2.5">
      {LAST_WEEK.map((day) => (
        <li key={day.date} className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2.5">
            <p className="text-sm font-semibold text-ink lg:text-base">{day.day} <span className="font-normal text-lead">{day.date}</span></p>
            {day.toReview ? <StatusBadge tone="alert">A revisar</StatusBadge> : day.isRestDay ? <StatusBadge tone="muted">Descanso</StatusBadge> : <span className="text-sm font-semibold text-ink tabular-nums lg:text-sm">{day.worked}</span>}
          </div>
          <dl className="mt-2.5 grid grid-cols-4 gap-2.5 text-center">
            {COLUMNS.map(({ key, label }) => (
              <div key={key} className="rounded-lg bg-paper py-1">
                <dt className="text-[0.6875rem] text-lead lg:text-[0.6875rem]">{label}</dt>
                <dd className="text-sm font-semibold text-ink tabular-nums lg:text-sm">{day[key]}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>

    <section className="mt-5 overflow-hidden rounded-xl border border-border bg-card">
      <WarningList warnings={MY_WARNINGS} variant="compact" />
      <WarningsLegend className="border-t border-border px-5 py-2.5" />
    </section>
  </>
);
