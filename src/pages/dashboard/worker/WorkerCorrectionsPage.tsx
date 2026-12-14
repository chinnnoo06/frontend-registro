import { useState } from 'react';
import { toast } from 'sonner';
import { HiOutlinePlus } from 'react-icons/hi2';
import { DisputeCorrectionModal } from '@/components/dashboard/corrections/DisputeCorrectionModal';
import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { SectionLabel } from '@/components/dashboard/ui/SectionLabel';
import { CorrectionCard } from '@/components/dashboard/worker/corrections/CorrectionCard';
import { MY_REQUESTS, OWNER_CHANGES_FOR_WORKER } from '@/utils/data/corrections';

// /trabajador/correcciones — mis solicitudes y las correcciones del patrón.
export const WorkerCorrectionsPage = () => {
  const [disputing, setDisputing] = useState(false);

  return (
    <>
      <WorkerPageTitle
        action={
          <LinkButton href="/trabajador/correcciones/nueva" size="sm">
            <HiOutlinePlus className={BUTTON_ICON} aria-hidden /> Solicitar
          </LinkButton>
        }
        description="Revisa los cambios que hizo tu patrón y sigue tus solicitudes."
      >
        Correcciones
      </WorkerPageTitle>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <section className="space-y-3">
        <SectionLabel variant="primary">Cambios de tu patrón</SectionLabel>
        {OWNER_CHANGES_FOR_WORKER.map((correction) => (
          <CorrectionCard
            key={correction.id}
            correction={correction}
            actions={
              correction.status === 'awaiting' && (
                <>
                  <ActionButton variant="outline" size="lg" onClick={() => setDisputing(true)}>Impugnar</ActionButton>
                  <ActionButton size="lg" onClick={() => toast.success('Aceptaste el cambio', { description: 'Queda en tu registro.' })}>Aceptar</ActionButton>
                </>
              )
            }
          />
        ))}
      </section>

      <section className="space-y-3">
        <SectionLabel>Mis solicitudes</SectionLabel>
        {MY_REQUESTS.map((correction) => (
          <CorrectionCard key={correction.id} correction={correction} />
        ))}
      </section>

      </div>

      <DisputeCorrectionModal open={disputing} onClose={() => setDisputing(false)} />
    </>
  );
};
