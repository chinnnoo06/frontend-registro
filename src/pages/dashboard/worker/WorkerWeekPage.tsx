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
    <div className="mb-4 flex justify-center sm:justify-start">
      <WeekNavigator label={TODAY.lastClosedWeek} />
    </div>

    <section className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div className="rounded-xl border border-primary/40 bg-primary/5 px-6 py-5 shadow-sm">
        <p className="text-sm font-medium">Trabajadas</p>
        <p className="cifra text-2xl font-bold text-primary">{LAST_WEEK_TOTALS.worked}</p>
      </div>
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <p className="text-xs text-muted-foreground">Ordinarias</p>
        <p className="cifra text-2xl font-bold">{LAST_WEEK_TOTALS.ordinary}<span className="text-sm font-normal text-muted-foreground"> / {RULES_2027.weeklyLimit}</span></p>
      </div>
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <p className="text-xs text-muted-foreground">Extra dobles</p>
        <p className="cifra text-2xl font-bold">{LAST_WEEK_TOTALS.double}<span className="text-sm font-normal text-muted-foreground"> / {RULES_2027.weeklyOvertimeCap}</span></p>
      </div>
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <p className="text-xs text-muted-foreground">Extra triples</p>
        <p className="cifra text-2xl font-bold">{LAST_WEEK_TOTALS.triple}</p>
      </div>
    </section>

    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {LAST_WEEK.map((day) => (
        <li key={day.date} className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2.5">
            <p className="text-sm font-semibold text-foreground">{day.day} <span className="font-normal text-muted-foreground">{day.date}</span></p>
            {day.toReview ? <StatusBadge tone="alert">A revisar</StatusBadge> : day.isRestDay ? <StatusBadge tone="muted">Descanso</StatusBadge> : <span className="text-sm font-semibold text-foreground tabular-nums">{day.worked}</span>}
          </div>
          <dl className="mt-2.5 grid grid-cols-4 gap-2.5 text-center">
            {COLUMNS.map(({ key, label }) => (
              <div key={key} className="rounded-md bg-muted py-1">
                <dt className="text-[0.6875rem] text-muted-foreground">{label}</dt>
                <dd className="text-sm font-semibold text-foreground tabular-nums">{day[key]}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>

    <section className="mt-4 overflow-hidden rounded-xl border bg-card shadow-sm">
      <WarningList warnings={MY_WARNINGS} variant="compact" />
      <WarningsLegend className="border-t px-6 py-3" />
    </section>
  </>
);
