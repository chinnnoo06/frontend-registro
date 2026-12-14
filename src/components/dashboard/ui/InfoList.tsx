import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TInfoListProps = {
  items: { label: string; value: ReactNode }[];
  /** columns: etiqueta a la izquierda en escritorio; stacked: etiqueta arriba. */
  layout?: 'columns' | 'stacked';
  className?: string;
};

// Lista de datos de solo lectura (etiqueta y valor).
export const InfoList = ({ items, layout = 'columns', className = '' }: TInfoListProps) => (
  <dl className={cn('divide-y', className)}>
    {items.map(({ label, value }) => (
      <div key={label} className={cn('grid gap-1 py-3 text-sm first:pt-0 last:pb-0', layout === 'columns' && 'sm:grid-cols-[11rem_1fr] sm:gap-4')}>
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="cifra font-medium">{value}</dd>
      </div>
    ))}
  </dl>
);
