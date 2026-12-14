import { useState, type ReactNode } from 'react';
import { useNavigate, useOutletContext } from 'react-router';
import { Link2, RotateCcw, UserMinus, UserPen } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { Avatar } from '@/components/dashboard/ui/Avatar';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { ActivationLinkModal } from '@/components/dashboard/workers/ActivationLinkModal';
import { DeactivateWorkerModal } from '@/components/dashboard/workers/DeactivateWorkerModal';
import { WorkerDialog } from '@/components/dashboard/workers/WorkerDialog';
import { WorkerTabs } from '@/components/dashboard/workers/WorkerTabs';
import { WorkerTags } from '@/components/dashboard/workers/WorkerTags';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TWorker } from '@/types/worker';

type TWorkerDetailShellProps = {
  worker: TWorker;
  /** La ruta …/editar abre el diálogo de edición sobre el detalle. */
  editing?: boolean;
  children: ReactNode;
};

// Encabezado y pestañas compartidos por las páginas del detalle de un trabajador.
export const WorkerDetailShell = ({ worker, editing = false, children }: TWorkerDetailShellProps) => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const navigate = useNavigate();
  const [resetOpen, setResetOpen] = useState(false);
  const [deactivateOpen, setDeactivateOpen] = useState(false);
  const isActive = worker.status === 'active';
  const detailUrl = `/empresa/trabajadores/${worker.id}`;

  return (
    <>
      <PageHeader
        back={{ href: '/empresa/trabajadores', label: 'Trabajadores' }}
        leading={<Avatar initials={worker.initials} size="lg" />}
        title={worker.name}
        description={
          <span className="mt-1 flex flex-wrap items-center gap-2">
            {worker.position} · No. {worker.employeeNumber}
            <WorkerTags worker={worker} />
          </span>
        }
        actions={
          isActive ? (
            <>
              <Button variant="outline" disabled={readOnly} onClick={() => navigate(`${detailUrl}/editar`)}>
                <UserPen /> Editar
              </Button>
              <Button variant="outline" disabled={readOnly} onClick={() => setResetOpen(true)}>
                <Link2 /> Restablecer acceso
              </Button>
              <Button variant="ghost" disabled={readOnly} onClick={() => setDeactivateOpen(true)}>
                <UserMinus /> Dar de baja
              </Button>
            </>
          ) : (
            <Button disabled={readOnly} onClick={() => toast.success(`${worker.name} está activo otra vez`)}>
              <RotateCcw /> Reactivar
            </Button>
          )
        }
      />
      <div className="px-4 pt-6 @7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl">
        <WorkerTabs workerId={worker.id} />
      </div>
      {children}
      <WorkerDialog open={editing} onOpenChange={(open) => !open && navigate(detailUrl)} worker={worker} readOnly={readOnly} />
      <ActivationLinkModal open={resetOpen} onClose={() => setResetOpen(false)} title="Enlace nuevo de acceso" workerName={worker.name} />
      <DeactivateWorkerModal worker={deactivateOpen ? worker : null} onClose={() => setDeactivateOpen(false)} />
    </>
  );
};
