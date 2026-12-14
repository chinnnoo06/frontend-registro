import type { ReactNode } from 'react';
import { SectionTitle } from '../ui/SectionTitle';

type TWorkerPageTitleProps = {
  children: string;
  description?: ReactNode;
  action?: ReactNode;
};

// Título de cada pantalla de la app del trabajador.
export const WorkerPageTitle = ({ children, description, action }: TWorkerPageTitleProps) => (
  <div className="mb-5 flex items-start justify-between gap-5">
    <div>
      <SectionTitle>{children}</SectionTitle>
      {description && <p className="mt-1 text-sm text-lead lg:text-base">{description}</p>}
    </div>
    {action}
  </div>
);
