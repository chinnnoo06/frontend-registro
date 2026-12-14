import { useState } from 'react';
import { useOutletContext, useParams, useSearchParams } from 'react-router';
import { HiOutlineCalendarDays, HiOutlineClock, HiOutlinePencilSquare, HiOutlinePlus } from 'react-icons/hi2';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { OwnerPunchModal } from '@/components/dashboard/owner/worker-records/OwnerPunchModal';
import { PunchHistoryModal } from '@/components/dashboard/owner/worker-records/PunchHistoryModal';
import { RecordsFilter } from '@/components/dashboard/owner/worker-records/RecordsFilter';
import { WorkerDetailShell } from '@/components/dashboard/owner/worker-detail/WorkerDetailShell';
import { WorkdayCard } from '@/components/dashboard/punches/WorkdayCard';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TOwnerPunchAction } from '@/types/punch';
import { WORKDAYS } from '@/utils/data/workdays';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';

// /empresa/trabajadores/:workerId/registros?desde=&hasta= — historial de marcas y correcciones del dueño.
export const WorkerRecordsPage = () => {
  const { workerId } = useParams();
  const [params] = useSearchParams();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [action, setAction] = useState<TOwnerPunchAction | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  return (
    <WorkerDetailShell worker={worker}>
      <PageContent>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <RecordsFilter from={params.get('desde') ?? '2027-01-04'} to={params.get('hasta') ?? '2027-01-11'} />
          <ActionButton variant="outline" className="mb-5" disabled={readOnly} onClick={() => setAction('add-workday')}>
            <HiOutlineCalendarDays className={BUTTON_ICON} aria-hidden /> Agregar jornada completa
          </ActionButton>
        </div>
        <div className="space-y-5">
          {WORKDAYS.map((workday) => (
            <WorkdayCard
              key={workday.id}
              workday={workday}
              renderPunchActions={(punch) => (
                <>
                  {punch.flag === 'to-review' && (
                    <ActionButton size="sm" disabled={readOnly} onClick={() => setAction('confirm-exit')}>Confirmar salida</ActionButton>
                  )}
                  {punch.previousTime && (
                    <ActionButton size="sm" variant="ghost" onClick={() => setHistoryOpen(true)}>
                      <HiOutlineClock className={BUTTON_ICON} aria-hidden /> Historial
                    </ActionButton>
                  )}
                  <ActionButton size="sm" variant="ghost" disabled={readOnly} onClick={() => setAction('change-time')}>
                    <HiOutlinePencilSquare className={BUTTON_ICON} aria-hidden /> Corregir
                  </ActionButton>
                </>
              )}
              footer={
                <ActionButton size="sm" variant="ghost" disabled={readOnly} onClick={() => setAction('add-punch')}>
                  <HiOutlinePlus className={BUTTON_ICON} aria-hidden /> Agregar marca que falta
                </ActionButton>
              }
            />
          ))}
        </div>
      </PageContent>
      <OwnerPunchModal action={action} onClose={() => setAction(null)} />
      <PunchHistoryModal open={historyOpen} onClose={() => setHistoryOpen(false)} />
    </WorkerDetailShell>
  );
};
