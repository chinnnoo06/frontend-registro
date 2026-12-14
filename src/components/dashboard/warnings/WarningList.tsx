import type { IconType } from 'react-icons';
import { HiOutlineClock, HiOutlineHeart, HiOutlineTruck } from 'react-icons/hi2';
import type { TWarning, TWarningLevel } from '@/types/warning';
import { SectionLabel } from '../ui/SectionLabel';

type TWarningListProps = {
  warnings: TWarning[];
  /** compact: sin icono ni categoría (tarjetas pequeñas). */
  variant?: 'full' | 'compact';
};

const LEVEL: Record<TWarningLevel, { label: string; icon: IconType }> = {
  limit: { label: 'Límite de horas', icon: HiOutlineClock },
  condition: { label: 'Condición del trabajador', icon: HiOutlineHeart },
  industry: { label: 'Giro: Transporte', icon: HiOutlineTruck },
};

// Lista de avisos preventivos (siempre en ámbar).
export const WarningList = ({ warnings, variant = 'full' }: TWarningListProps) => (
  <ul>
    {warnings.map((warning) => {
      const { label, icon: Icon } = LEVEL[warning.level];
      return (
        <li key={warning.id} className="flex gap-4 border-b px-6 py-4 last:border-0">
          {variant === 'full' ? (
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-alert/10 text-alert">
              <Icon className="size-4" aria-hidden />
            </span>
          ) : (
            <span className="mt-2 size-2 shrink-0 rounded-full bg-alert" aria-hidden />
          )}
          <div>
            {variant === 'full' && <SectionLabel>{label}</SectionLabel>}
            <p className="mt-1 text-sm font-medium">
              {warning.workerName ? `${warning.workerName}: ` : ''}
              {warning.title}
            </p>
            <p className="cifra mt-0.5 text-sm text-muted-foreground">{warning.detail}</p>
          </div>
        </li>
      );
    })}
  </ul>
);
