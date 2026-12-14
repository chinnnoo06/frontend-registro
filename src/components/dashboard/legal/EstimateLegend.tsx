import { ESTIMATE_LEGEND } from '@/utils/data/warnings';

type TEstimateLegendProps = {
  className?: string;
};

// Leyenda fija del pago estimado.
export const EstimateLegend = ({ className = '' }: TEstimateLegendProps) => (
  <p className={`text-xs leading-relaxed text-lead lg:text-[0.8125rem] ${className}`}>{ESTIMATE_LEGEND}</p>
);
