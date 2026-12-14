import { useOutletContext } from 'react-router';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { PunchClock } from '@/components/dashboard/worker/home/PunchClock';
import { RemainingHours } from '@/components/dashboard/worker/home/RemainingHours';
import { WorkerStateScreen } from '@/components/dashboard/worker/home/WorkerStateScreen';
import type { TWorkerOutletContext } from '@/types/layout';
import { TODAY } from '@/utils/data/today';
import { MY_WARNINGS } from '@/utils/data/warnings';

// /trabajador — su jornada. Estados de ejemplo: ?estado=suspendida | vencido | sin-conexion
export const WorkerHomePage = () => {
  const { appState } = useOutletContext<TWorkerOutletContext>();

  if (appState === 'suspended') return <WorkerStateScreen appState="suspended" />;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-lead lg:text-sm">{TODAY.long}</p>
        <SectionTitle>Hola, Héctor</SectionTitle>
      </div>
      {appState !== 'normal' && <WorkerStateScreen appState={appState} />}
      <PunchClock appState={appState} />
      <RemainingHours />
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="px-5 pt-5">
          <SectionTitle as="h2" size="card">Tus avisos</SectionTitle>
        </div>
        <WarningList warnings={MY_WARNINGS} variant="compact" />
        <WarningsLegend className="border-t border-border px-5 py-2.5" />
      </section>
    </div>
  );
};
