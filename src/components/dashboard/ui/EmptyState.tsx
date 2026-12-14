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
  <div className="flex flex-col items-center px-5 py-15 text-center">
    <span className="grid size-12 place-items-center rounded-xl bg-bone text-lead">
      {icon ?? <HiOutlineInbox className="size-6 lg:size-6" aria-hidden />}
    </span>
    <p className="mt-5 text-sm font-semibold text-ink lg:text-base">{title}</p>
    {children && <p className="mt-1 max-w-sm text-sm text-lead lg:text-sm">{children}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);
