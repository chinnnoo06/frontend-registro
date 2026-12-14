import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import { ActivationLinkModal } from '@/components/dashboard/workers/ActivationLinkModal';
import { WorkerForm } from '@/components/dashboard/workers/WorkerForm';
import type { TOwnerOutletContext } from '@/types/layout';

// /empresa/trabajadores/nuevo — al guardar muestra el enlace de activación.
export const NewWorkerPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [saved, setSaved] = useState(false);

  return (
    <>
      <PageHeader back={{ href: '/empresa/trabajadores', label: 'Trabajadores' }} title="Dar de alta a un trabajador" description="Al guardar te damos un enlace para que active su cuenta desde su celular." />
      <PageContent>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
        >
          <Card
            className="max-w-3xl"
            footer={
              <div className="flex justify-end gap-2.5">
                <LinkButton href="/empresa/trabajadores" variant="outline">Cancelar</LinkButton>
                <ActionButton type="submit" disabled={readOnly}>Guardar y crear enlace</ActionButton>
              </div>
            }
          >
            <WorkerForm disabled={readOnly} />
          </Card>
        </form>
      </PageContent>
      <ActivationLinkModal
        open={saved}
        onClose={() => setSaved(false)}
        title="Listo, ya está dado de alta"
        workerName="el trabajador"
        scheduleWarnings={['Su horario de 22:00 a 05:00 es nocturno: la jornada ordinaria es de 7 horas y lo demás cuenta como extra.']}
      />
    </>
  );
};
