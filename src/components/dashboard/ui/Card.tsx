import type { ReactNode } from 'react';
import { SectionTitle } from './SectionTitle';

type TCardProps = {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  /** Sin padding interior: para tablas y listas que llegan al borde. */
  flush?: boolean;
  className?: string;
};

// Tarjeta de sección: blanco, borde de 1 px, sin sombra (la jerarquía se hace con color y espacio).
export const Card = ({ title, description, action, footer, children, flush = false, className = '' }: TCardProps) => {
  const hasHeader = Boolean(title || action);

  return (
    <section className={`overflow-hidden rounded-xl border border-border bg-card ${className}`}>
      {hasHeader && (
        <header className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2.5 px-5 pt-5 pb-5">
          <div className="min-w-0">
            {title && <SectionTitle as="h2" size="card">{title}</SectionTitle>}
            {description && <p className="mt-1 text-sm text-lead lg:text-sm">{description}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={flush ? '' : `px-5 pb-5 ${hasHeader ? '' : 'pt-5'}`}>{children}</div>
      {footer && <footer className="border-t border-border bg-paper/60 px-5 py-2.5 text-sm text-lead lg:text-sm">{footer}</footer>}
    </section>
  );
};
