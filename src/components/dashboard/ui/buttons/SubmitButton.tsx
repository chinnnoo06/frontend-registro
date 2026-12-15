import type { ComponentProps } from 'react';
import { HiOutlineArrowPath } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { Button } from '../shadcn/button';

type TSubmitButtonProps = ComponentProps<typeof Button> & {
  pending?: boolean;
  /** Texto mientras se guarda, en gerundio (p. ej. «Guardando…»). */
  pendingLabel?: string;
};

// Botón de envío: mientras guarda muestra un spinner y el texto en gerundio, con el mismo ancho.
export const SubmitButton = ({ pending = false, pendingLabel = 'Guardando…', children, className, disabled, ...props }: TSubmitButtonProps) => (
  <Button type="submit" disabled={pending || disabled} aria-busy={pending} className={cn('relative', className)} {...props}>
    <span className={cn('inline-flex items-center gap-2', pending && 'invisible')}>{children}</span>
    {pending && (
      <span className="absolute inset-0 inline-flex items-center justify-center gap-2">
        <HiOutlineArrowPath className="animate-spin motion-reduce:animate-none" aria-hidden />
        {pendingLabel}
      </span>
    )}
  </Button>
);
