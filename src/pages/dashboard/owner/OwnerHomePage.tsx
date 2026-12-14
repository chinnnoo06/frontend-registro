import { HiOutlineClipboardDocumentCheck, HiOutlineMoon, HiOutlinePause, HiOutlinePlay } from 'react-icons/hi2';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { PendingRequestsList } from '@/components/dashboard/owner/home/PendingRequestsList';
import { TeamNowTable } from '@/components/dashboard/owner/home/TeamNowTable';
import { TeamWeekChart } from '@/components/dashboard/owner/home/TeamWeekChart';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import { StatCard } from '@/components/dashboard/ui/StatCard';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { CORRECTIONS } from '@/utils/data/corrections';
import { TODAY } from '@/utils/data/today';
import { WARNINGS } from '@/utils/data/warnings';
import { WORKERS } from '@/utils/data/workers';

const STAT_ICON = 'size-4.5 lg:size-5';

// /empresa/inicio — panel «ahora».
export const OwnerHomePage = () => {
  const active = WORKERS.filter((worker) => worker.status === 'active');
  const count = (state: string) => active.filter((worker) => worker.now.state === state).length;
  const pending = CORRECTIONS.filter((correction) => correction.status === 'pending');

  return (
    <>
      <PageHeader label={`${TODAY.long} · ${TODAY.time}`} title="Así va tu gente ahora" description="Se actualiza con cada marca." />
      <PageContent>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          <StatCard label="Trabajando" value={count('working')} caption={`de ${active.length} activos`} icon={<HiOutlinePlay className={STAT_ICON} />} />
          <StatCard label="En descanso" value={count('on-break')} icon={<HiOutlinePause className={STAT_ICON} />} />
          <StatCard label="Fuera de turno" value={count('off-shift')} icon={<HiOutlineMoon className={STAT_ICON} />} />
          <StatCard label="Por aceptar" value={pending.length} caption="solicitudes de corrección pendientes" highlight icon={<HiOutlineClipboardDocumentCheck className={STAT_ICON} />} />
        </div>

        <Card title="Tu gente hoy" description="Estado, desde qué hora, horas de hoy contra su límite y avisos." flush>
          <TeamNowTable workers={active} warnings={WARNINGS} />
        </Card>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10">
          <Card title="Horas de la plantilla esta semana" description={TODAY.week}>
            <TeamWeekChart />
          </Card>
          <Card title="Solicitudes pendientes" action={<LinkButton href="/empresa/correcciones" variant="ghost" size="sm">Ver todas</LinkButton>} flush>
            <PendingRequestsList requests={pending} />
          </Card>
        </div>

        <Card title="Avisos" footer={<WarningsLegend />} flush>
          <WarningList warnings={WARNINGS} />
        </Card>
      </PageContent>
    </>
  );
};
