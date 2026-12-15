import { HiOutlineClipboardDocumentCheck, HiOutlineMoon, HiOutlinePause, HiOutlinePlay } from 'react-icons/hi2';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { PendingRequestsList } from '@/components/dashboard/owner/home/PendingRequestsList';
import { TeamNowTable } from '@/components/dashboard/owner/home/TeamNowTable';
import { TeamStatusDonut } from '@/components/dashboard/owner/home/TeamStatusDonut';
import { TeamWeekChart } from '@/components/dashboard/owner/home/TeamWeekChart';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import { StatCard } from '@/components/dashboard/ui/StatCard';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { CORRECTIONS } from '@/utils/data/corrections';
import { TODAY } from '@/utils/data/today';
import { WARNINGS } from '@/utils/data/warnings';
import { WORKERS } from '@/utils/data/workers';
import { FADE_UP, stagger } from '@/utils/motion/variants';

// /empresa/inicio — panel «ahora», con la estructura del Dashboard de la referencia.
export const OwnerHomePage = () => {
  const loading = useDemoLoading();
  const active = WORKERS.filter((worker) => worker.status === 'active');
  const count = (state: string) => active.filter((worker) => worker.now.state === state).length;
  const pending = CORRECTIONS.filter((correction) => correction.status === 'pending');

  return (
    <>
      <PageHeader
        title="Así va tu gente ahora"
        description={`${TODAY.long} · ${TODAY.time}. Se actualiza con cada marca.`}
        actions={<LinkButton href="/empresa/corte-semanal">Ver corte semanal</LinkButton>}
      />
      <PageContent>
        {loading ? (
          <DashboardSkeleton />
        ) : (
          <>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard style={stagger(0)} label="Trabajando" value={count('working')} caption={`de ${active.length} activos`} icon={<HiOutlinePlay />} hint="Marcaron entrada y no han salido ni están en descanso." />
          <StatCard style={stagger(1)} label="En descanso" value={count('on-break')} caption="con descanso abierto" icon={<HiOutlinePause />} hint="Marcaron inicio de descanso y aún no lo terminan." />
          <StatCard style={stagger(2)} label="Fuera de turno" value={count('off-shift')} caption="sin jornada abierta" icon={<HiOutlineMoon />} hint="No han marcado hoy o ya marcaron su salida." />
          <StatCard style={stagger(3)} label="Por aceptar" value={pending.length} caption="solicitudes de corrección" highlight icon={<HiOutlineClipboardDocumentCheck />} hint="Correcciones que tu gente pidió y esperan tu respuesta." />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
          <Card className="lg:col-span-4" title="Horas de la plantilla esta semana" description={`${TODAY.week}. Cambia entre la vista por día y por persona.`}>
            <TeamWeekChart />
          </Card>
          <Card
            className="lg:col-span-3"
            title="Solicitudes pendientes"
            description={`Tienes ${pending.length} correcciones por revisar.`}
            action={<LinkButton href="/empresa/correcciones" variant="outline" size="sm">Ver todas</LinkButton>}
          >
            <PendingRequestsList requests={pending} />
          </Card>
        </div>

        <Card className={FADE_UP} title="Tu gente hoy" description="Estado, desde qué hora, horas de hoy contra su límite y avisos." flush>
          <TeamNowTable workers={active} warnings={WARNINGS} />
        </Card>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
          <Card className="lg:col-span-3" title="Estado de tu gente" description="Pasa el cursor por la dona o la lista para ver cada grupo.">
            <TeamStatusDonut working={count('working')} onBreak={count('on-break')} offShift={count('off-shift')} />
          </Card>
          <Card className="lg:col-span-4" title="Avisos" description="Lo que conviene revisar antes de que se convierta en un problema." footer={<WarningsLegend />} flush>
            <WarningList warnings={WARNINGS} />
          </Card>
        </div>
          </>
        )}
      </PageContent>
    </>
  );
};
