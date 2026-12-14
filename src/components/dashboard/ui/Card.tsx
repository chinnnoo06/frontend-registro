import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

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

// Tarjeta de sección con el acabado de shadcn/ui (Card, CardHeader, CardContent, CardFooter).
export const Card = ({ title, description, action, footer, children, flush = false, className = '' }: TCardProps) => {
  const hasHeader = Boolean(title || action);

  return (
    <section className={cn('flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm', className)}>
      {hasHeader && (
        <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-6 pt-6 pb-4">
          <div className="grid min-w-0 gap-1.5">
            {title && <h2 className="leading-none font-semibold">{title}</h2>}
            {description && <div className="text-sm text-muted-foreground">{description}</div>}
          </div>
          {action}
        </header>
      )}
      <div className={flush ? '' : cn('px-6 pb-6', !hasHeader && 'pt-6')}>{children}</div>
      {footer && <footer className="border-t px-6 py-3 text-sm text-muted-foreground">{footer}</footer>}
    </section>
  );
};
