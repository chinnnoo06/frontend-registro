import { useState } from 'react';
import { useOutletContext, useParams } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import { Notice } from '@/components/dashboard/ui/Notice';
import { WorkerForm } from '@/components/dashboard/workers/WorkerForm';
import type { TOwnerOutletContext } from '@/types/layout';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';

// /empresa/trabajadores/:workerId/editar — mismo formulario que el alta, sin foto ni condición.
export const EditWorkerPage = () => {
  const { workerId } = useParams();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [saved, setSaved] = useState(false);
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  return (
    <>
      <PageHeader back={{ href: `/empresa/trabajadores/${worker.id}`, label: worker.name }} title="Editar datos" />
      <PageContent>
        <form
          noValidate
          className="max-w-3xl space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
        >
          {saved && (
            <Notice tone="active" title="Guardamos los cambios">
              Aviso sobre su horario: de 06:00 a 14:00 son 8 horas, justo el límite diario. Cualquier minuto de más cuenta como extra.
            </Notice>
          )}
          <Card
            footer={
              <div className="flex justify-end gap-2.5">
                <LinkButton href={`/empresa/trabajadores/${worker.id}`} variant="outline">Cancelar</LinkButton>
                <ActionButton type="submit" disabled={readOnly}>Guardar cambios</ActionButton>
              </div>
            }
          >
            <WorkerForm worker={worker} disabled={readOnly} />
          </Card>
        </form>
      </PageContent>
    </>
  );
};
