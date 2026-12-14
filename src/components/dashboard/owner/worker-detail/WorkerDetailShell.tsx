import { useState, type ReactNode } from 'react';
import { useOutletContext } from 'react-router';
import { HiOutlineArrowPath, HiOutlineLink, HiOutlinePencilSquare, HiOutlineUserMinus } from 'react-icons/hi2';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Avatar } from '@/components/dashboard/ui/Avatar';
import { ActivationLinkModal } from '@/components/dashboard/workers/ActivationLinkModal';
import { DeactivateWorkerModal } from '@/components/dashboard/workers/DeactivateWorkerModal';
import { WorkerTabs } from '@/components/dashboard/workers/WorkerTabs';
import { WorkerTags } from '@/components/dashboard/workers/WorkerTags';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TWorker } from '@/types/worker';

type TWorkerDetailShellProps = {
  worker: TWorker;
  children: ReactNode;
};

// Encabezado y pestañas compartidos por las páginas del detalle de un trabajador.
export const WorkerDetailShell = ({ worker, children }: TWorkerDetailShellProps) => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [resetOpen, setResetOpen] = useState(false);
  const [deactivateOpen, setDeactivateOpen] = useState(false);
  const isActive = worker.status === 'active';

  return (
    <>
      <PageHeader
        back={{ href: '/empresa/trabajadores', label: 'Trabajadores' }}
        leading={<Avatar initials={worker.initials} size="lg" />}
        title={worker.name}
        description={
          <span className="flex flex-wrap items-center gap-2.5">
            {worker.position} · No. {worker.employeeNumber}
            <WorkerTags worker={worker} />
          </span>
        }
        actions={
          isActive ? (
            <>
              {readOnly ? (
                <ActionButton variant="outline" disabled><HiOutlinePencilSquare className={BUTTON_ICON} aria-hidden /> Editar</ActionButton>
              ) : (
                <LinkButton href={`/empresa/trabajadores/${worker.id}/editar`} variant="outline"><HiOutlinePencilSquare className={BUTTON_ICON} aria-hidden /> Editar</LinkButton>
              )}
              <ActionButton variant="outline" disabled={readOnly} onClick={() => setResetOpen(true)}><HiOutlineLink className={BUTTON_ICON} aria-hidden /> Restablecer acceso</ActionButton>
              <ActionButton variant="ghost" disabled={readOnly} onClick={() => setDeactivateOpen(true)}><HiOutlineUserMinus className={BUTTON_ICON} aria-hidden /> Dar de baja</ActionButton>
            </>
          ) : (
            <ActionButton disabled={readOnly}><HiOutlineArrowPath className={BUTTON_ICON} aria-hidden /> Reactivar</ActionButton>
          )
        }
      />
      <div className="mt-5">
        <WorkerTabs workerId={worker.id} />
      </div>
      {children}
      <ActivationLinkModal open={resetOpen} onClose={() => setResetOpen(false)} title="Enlace nuevo de acceso" workerName={worker.name} />
      <DeactivateWorkerModal worker={deactivateOpen ? worker : null} onClose={() => setDeactivateOpen(false)} />
    </>
  );
};
