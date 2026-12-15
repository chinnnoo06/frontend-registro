import type { ReactNode } from 'react';
import { HiOutlineInbox } from 'react-icons/hi2';

type TEmptyStateProps = {
  title: string;
  children?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
};

// Estado vacío: cuando una lista o búsqueda no tiene resultados.
export const EmptyState = ({ title, children, icon, action }: TEmptyStateProps) => (
  <div className="flex flex-col items-center px-6 py-12 text-center">
    <span className="grid size-10 place-items-center rounded-lg border bg-muted text-muted-foreground [&_svg]:size-5">{icon ?? <HiOutlineInbox aria-hidden />}</span>
    <p className="mt-4 text-sm font-medium">{title}</p>
    {children && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{children}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
