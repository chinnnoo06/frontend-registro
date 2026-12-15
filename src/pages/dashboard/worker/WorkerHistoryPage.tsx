import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import { ExportDialog } from '@/components/dashboard/export/ExportDialog';
import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { WorkdayCard } from '@/components/dashboard/punches/WorkdayCard';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { WorkerHistoryFilter } from '@/components/dashboard/worker/history/WorkerHistoryFilter';
import { WORKDAYS } from '@/utils/data/workdays';

// /trabajador/historial?desde=&hasta= — cada marca, con «Solicitar corrección» y «Descargar mi historial»
// (solo horas, nunca montos; PDF o CSV). Descargar sigue activo con el servicio vencido.
export const WorkerHistoryPage = () => {
  const [params] = useSearchParams();
  const [exportOpen, setExportOpen] = useState(false);
  const from = params.get('desde') ?? '2027-01-04';
  const to = params.get('hasta') ?? '2027-01-11';

  return (
    <>
      <WorkerPageTitle
        description="Cada marca que hiciste. Si algo está mal, solicita una corrección."
        action={
          <Button variant="outline" onClick={() => setExportOpen(true)}>
            <HiOutlineArrowDownTray /> Descargar mi historial
          </Button>
        }
      >
        Historial
      </WorkerPageTitle>
      <WorkerHistoryFilter from={from} to={to} />
      <div className="grid gap-4 lg:grid-cols-2">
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
      {exportOpen && (
        <ExportDialog
          open={exportOpen}
          onOpenChange={setExportOpen}
          title="Descargar mi historial"
          description="Tus marcas y tus horas de cada día, con las correcciones. Solo horas, sin montos."
          fileParts={['mi historial']}
          formats={['pdf', 'csv']}
          defaultFrom={from}
          defaultTo={to}
        />
      )}
    </>
  );
};
