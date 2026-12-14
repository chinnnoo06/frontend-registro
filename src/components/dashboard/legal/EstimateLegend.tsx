import { ESTIMATE_LEGEND } from '@/utils/data/warnings';

type TEstimateLegendProps = {
  className?: string;
};

// Leyenda fija del pago estimado.
export const EstimateLegend = ({ className = '' }: TEstimateLegendProps) => (
  <p className={`text-xs leading-relaxed text-muted-foreground ${className}`}>{ESTIMATE_LEGEND}</p>
);
