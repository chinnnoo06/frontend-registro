import { useState } from 'react';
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
      >
        Correcciones
      </WorkerPageTitle>

      <section className="space-y-2.5">
        <SectionLabel variant="primary">Cambios de tu patrón</SectionLabel>
        {OWNER_CHANGES_FOR_WORKER.map((correction) => (
          <CorrectionCard
            key={correction.id}
            correction={correction}
            actions={
              correction.status === 'awaiting' && (
                <>
                  <ActionButton variant="outline" size="lg" onClick={() => setDisputing(true)}>Impugnar</ActionButton>
                  <ActionButton size="lg">Aceptar</ActionButton>
                </>
              )
            }
          />
        ))}
      </section>

      <section className="mt-10 space-y-2.5">
        <SectionLabel>Mis solicitudes</SectionLabel>
        {MY_REQUESTS.map((correction) => (
          <CorrectionCard key={correction.id} correction={correction} />
        ))}
      </section>

      <DisputeCorrectionModal open={disputing} onClose={() => setDisputing(false)} />
    </>
  );
};
