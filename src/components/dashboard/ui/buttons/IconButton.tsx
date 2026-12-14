import type { ComponentPropsWithRef } from 'react';
import { BUTTON_DISABLED, BUTTON_VARIANT, ICON_BUTTON_SIZE } from './styles';

type TIconButtonProps = ComponentPropsWithRef<'button'> & {
  /** Obligatorio: el botón no tiene texto visible. */
  'aria-label': string;
  variant?: 'ghost' | 'outline';
  size?: 'sm' | 'md';
};

// Botón con solo icono (menú, cerrar, acciones de una fila). El icono se pasa en children.
export const IconButton = ({ children, variant = 'ghost', size = 'md', className, type = 'button', ...props }: TIconButtonProps) => (
  <button
    {...props}
    type={type}
    className={`grid shrink-0 cursor-pointer place-items-center rounded-lg border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/10 ${ICON_BUTTON_SIZE[size]} ${BUTTON_VARIANT[variant]} ${BUTTON_DISABLED} ${className ?? ''}`}
  >
    {children}
  </button>
);
