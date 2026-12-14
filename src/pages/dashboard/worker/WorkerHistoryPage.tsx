import { useSearchParams } from 'react-router';
import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { WorkdayCard } from '@/components/dashboard/punches/WorkdayCard';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { WorkerHistoryFilter } from '@/components/dashboard/worker/history/WorkerHistoryFilter';
import { WORKDAYS } from '@/utils/data/workdays';

// /trabajador/historial?desde=&hasta= — cada marca, con «Solicitar corrección».
export const WorkerHistoryPage = () => {
  const [params] = useSearchParams();

  return (
    <>
      <WorkerPageTitle>Historial</WorkerPageTitle>
      <WorkerHistoryFilter from={params.get('desde') ?? '2027-01-04'} to={params.get('hasta') ?? '2027-01-11'} />
      <div className="space-y-2.5">
        {WORKDAYS.map((workday) => (
          <WorkdayCard
            key={workday.id}
            workday={workday}
            renderPunchActions={() => (
              <LinkButton href="/trabajador/correcciones/nueva" variant="ghost" size="sm">Solicitar corrección</LinkButton>
            )}
          />
        ))}
      </div>
    </>
  );
};
