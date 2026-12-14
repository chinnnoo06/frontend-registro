import type { ReactNode } from 'react';

type TInfoListProps = {
  items: { label: string; value: ReactNode }[];
  /** columns: etiqueta a la izquierda en escritorio; stacked: etiqueta arriba. */
  layout?: 'columns' | 'stacked';
  className?: string;
};

// Lista de datos de solo lectura (etiqueta y valor).
export const InfoList = ({ items, layout = 'columns', className = '' }: TInfoListProps) => (
  <dl className={`divide-y divide-border ${className}`}>
    {items.map(({ label, value }) => (
      <div key={label} className={`grid gap-1 py-2.5 first:pt-0 last:pb-0 ${layout === 'columns' ? 'sm:grid-cols-[11rem_1fr] sm:gap-5' : ''}`}>
        <dt className="text-sm text-lead lg:text-sm">{label}</dt>
        <dd className="text-sm font-semibold text-ink tabular-nums lg:text-base">{value}</dd>
      </div>
    ))}
  </dl>
);
