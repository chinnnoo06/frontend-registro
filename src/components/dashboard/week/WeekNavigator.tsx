import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2';
import { IconButton } from '../ui/buttons/IconButton';

type TWeekNavigatorProps = {
  label: string;
  caption?: string;
  /** Sin semana siguiente (la semana en curso es la última). */
  isLast?: boolean;
};

// Flechas para ir a la semana anterior o siguiente (el filtro va en la URL: ?semana=).
export const WeekNavigator = ({ label, caption, isLast = false }: TWeekNavigatorProps) => (
  <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1">
    <IconButton aria-label="Semana anterior" size="sm">
      <HiOutlineChevronLeft className="size-4" aria-hidden />
    </IconButton>
    <div className="px-2.5 text-center">
      <p className="text-sm font-semibold whitespace-nowrap text-foreground tabular-nums">{label}</p>
      {caption && <p className="text-xs text-muted-foreground">{caption}</p>}
    </div>
    <IconButton aria-label="Semana siguiente" size="sm" disabled={isLast}>
      <HiOutlineChevronRight className="size-4" aria-hidden />
    </IconButton>
  </div>
);
