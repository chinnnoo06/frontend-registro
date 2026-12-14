import { useState } from 'react';
import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { BackLink } from '@/components/dashboard/auth/BackLink';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { NewCorrectionForm } from '@/components/dashboard/worker/corrections/NewCorrectionForm';

// /trabajador/correcciones/nueva
export const NewCorrectionPage = () => {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <AuthResult tone="success" title="Enviamos tu solicitud" actions={<LinkButton href="/trabajador/correcciones" size="lg" width="full">Ver mis correcciones</LinkButton>}>
        <p>Tu patrón la revisa y te avisamos cuando la apruebe o la rechace.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <BackLink href="/trabajador/correcciones">Correcciones</BackLink>
      <WorkerPageTitle description="Pide que se agregue o cambie una marca. Tu patrón la revisa.">Solicitar corrección</WorkerPageTitle>
      <div className="max-w-2xl">
        <NewCorrectionForm onSubmit={() => setSent(true)} />
      </div>
    </>
  );
};
