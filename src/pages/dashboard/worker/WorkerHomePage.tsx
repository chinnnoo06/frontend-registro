import { useOutletContext } from 'react-router';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { Card } from '@/components/dashboard/ui/Card';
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
    <div className="space-y-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold tracking-tight">Hola, Héctor</h1>
        <p className="text-muted-foreground">{TODAY.long}. Aquí marcas tu entrada, descansos y salida.</p>
      </div>
      {appState !== 'normal' && <WorkerStateScreen appState={appState} />}
      {/* En celular, una columna; en escritorio, el reloj a la izquierda y el resumen a la derecha. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
        <PunchClock appState={appState} />
        <div className="space-y-4">
          <RemainingHours />
          <Card title="Tus avisos" description="Lo que conviene que sepas de tus horas." footer={<WarningsLegend />} flush>
            <WarningList warnings={MY_WARNINGS} variant="compact" />
          </Card>
        </div>
      </div>
    </div>
  );
};
