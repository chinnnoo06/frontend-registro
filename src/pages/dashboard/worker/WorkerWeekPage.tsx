import { HiOutlineBanknotes, HiOutlineCalendarDays, HiOutlineClock } from 'react-icons/hi2';
import { Card } from '@/components/dashboard/ui/Card';
import { StatCard } from '@/components/dashboard/ui/StatCard';
import { WorkerWeekChart } from '@/components/dashboard/worker/week/WorkerWeekChart';
import { stagger } from '@/utils/motion/variants';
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
      <StatCard style={stagger(0)} label="Trabajadas" value={LAST_WEEK_TOTALS.worked} caption="horas en total" icon={<HiOutlineClock />} highlight />
      <StatCard style={stagger(1)} label="Ordinarias" value={LAST_WEEK_TOTALS.ordinary} caption={`de ${RULES_2027.weeklyLimit} a la semana`} icon={<HiOutlineCalendarDays />} hint="Las horas de tu jornada normal. En 2027 el máximo es de 46 a la semana." />
      <StatCard style={stagger(2)} label="Extra dobles" value={LAST_WEEK_TOTALS.double} caption={`de ${RULES_2027.weeklyOvertimeCap} permitidas`} icon={<HiOutlineBanknotes />} hint="Las primeras horas extra de la semana. Se pagan al doble." />
      <StatCard style={stagger(3)} label="Extra triples" value={LAST_WEEK_TOTALS.triple} caption="pasando el tope" icon={<HiOutlineBanknotes />} hint="Las horas extra que pasan del tope semanal. Se pagan al triple." />
    </section>

    <Card className="mb-4" title="Horas por día" description="Pasa el cursor o toca una barra para ver las horas exactas de ese día.">
      <WorkerWeekChart days={LAST_WEEK} />
    </Card>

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
