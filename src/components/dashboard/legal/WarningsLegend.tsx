import { WARNINGS_LEGEND } from '@/utils/data/warnings';

type TWarningsLegendProps = {
  className?: string;
};

// Leyenda fija que acompaña a todo aviso.
export const WarningsLegend = ({ className = '' }: TWarningsLegendProps) => (
  <p className={`text-xs text-muted-foreground ${className}`}>{WARNINGS_LEGEND}</p>
);
