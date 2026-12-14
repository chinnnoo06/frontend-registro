import type { ReactNode } from 'react';

type TWorkerPageTitleProps = {
  children: string;
  description?: ReactNode;
  action?: ReactNode;
};

// Título de cada pantalla de la app del trabajador.
export const WorkerPageTitle = ({ children, description, action }: TWorkerPageTitleProps) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
    <div>
      <h1 className="text-2xl font-bold tracking-tight">{children}</h1>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
    {action}
  </div>
);
