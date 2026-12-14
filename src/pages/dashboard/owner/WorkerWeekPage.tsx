import { useOutletContext, useParams, useSearchParams } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { EstimatedPayCard } from '@/components/dashboard/owner/worker-week/EstimatedPayCard';
import { WorkerDetailShell } from '@/components/dashboard/owner/worker-detail/WorkerDetailShell';
import { Card } from '@/components/dashboard/ui/Card';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { WeekTable } from '@/components/dashboard/week/WeekTable';
import type { TOwnerOutletContext } from '@/types/layout';
import { RULES_2027, TODAY } from '@/utils/data/today';
import { WARNINGS } from '@/utils/data/warnings';
import { LAST_WEEK, LAST_WEEK_TOTALS } from '@/utils/data/workdays';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';

// /empresa/trabajadores/:workerId/semana?semana= — estado de ejemplo: ?salario=vacio
export const WorkerWeekPage = () => {
  const { workerId } = useParams();
  const [params] = useSearchParams();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  const warnings = WARNINGS.filter((warning) => warning.workerName === worker.name);

  return (
    <WorkerDetailShell worker={worker}>
      <PageContent>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <WeekNavigator label={TODAY.lastClosedWeek} caption="Última semana terminada" />
          <p className="text-sm text-muted-foreground">
            Topes de 2027: {RULES_2027.weeklyLimit} ordinarias y {RULES_2027.weeklyOvertimeCap} extra por semana.
          </p>
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] xl:gap-10">
          <div className="space-y-5 lg:space-y-10">
            <Card title="Día por día" flush>
              <WeekTable days={LAST_WEEK} totals={LAST_WEEK_TOTALS} limits={{ ordinary: RULES_2027.weeklyLimit, double: RULES_2027.weeklyOvertimeCap }} />
            </Card>
            {warnings.length > 0 && (
              <Card title="Avisos de la semana" footer={<WarningsLegend />} flush>
                <WarningList warnings={warnings} variant="compact" />
              </Card>
            )}
          </div>
          <EstimatedPayCard readOnly={readOnly} missingWage={params.get('salario') === 'vacio'} />
        </div>
      </PageContent>
    </WorkerDetailShell>
  );
};
