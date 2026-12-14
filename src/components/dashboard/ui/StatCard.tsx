import type { ReactNode } from 'react';
import { SectionLabel } from './SectionLabel';

type TStatCardProps = {
  label: string;
  value: ReactNode;
  caption?: ReactNode;
  icon?: ReactNode;
  /** Una sola cifra por vista va en rojo: la que hay que mirar. */
  highlight?: boolean;
  className?: string;
};

// Cómo se muestra un dato: etiqueta arriba, cifra grande y comparación abajo.
export const StatCard = ({ label, value, caption, icon, highlight = false, className = '' }: TStatCardProps) => (
  <div className={`flex flex-col rounded-xl border border-border bg-card p-5 ${className}`}>
    <div className="flex items-center gap-2.5">
      {icon && (
        <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${highlight ? 'bg-red-stamp/10 text-red-stamp' : 'bg-bone text-ink'}`}>
          {icon}
        </span>
      )}
      <SectionLabel>{label}</SectionLabel>
    </div>
    <p className={`mt-5 text-[2rem] leading-none font-bold tracking-[-0.01em] tabular-nums lg:text-[2rem] ${highlight ? 'text-red-stamp' : 'text-ink'}`}>
      {value}
    </p>
    {caption && <p className="mt-2.5 text-sm text-lead lg:text-sm">{caption}</p>}
  </div>
);
