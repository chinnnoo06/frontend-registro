import { cn } from '@/utils/cn';

type TSpinnerProps = {
  className?: string;
};

// Indicador de espera para botones: un aro que gira (no gira con «reducir movimiento»).
export const Spinner = ({ className }: TSpinnerProps) => (
  <span
    className={cn('inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none', className)}
    aria-hidden
  />
);
