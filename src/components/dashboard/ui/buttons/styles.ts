import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';

// Estilos compartidos por todos los botones del dashboard (ActionButton, LinkButton, IconButton…).
// Separados de los de la landing a propósito, aunque se parezcan.
// Solo colores de index.css; texto con dos tamaños (< lg y lg); espaciados base 5.

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-lg border font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/10';

export const BUTTON_SIZE: Record<TButtonSize, string> = {
  sm: 'h-9 px-2.5 text-xs lg:text-sm',
  md: 'h-10 px-5 text-sm lg:text-sm',
  lg: 'h-12 px-5 text-sm lg:text-base',
  xl: 'h-15 px-5 text-base lg:text-lg rounded-xl',
};

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary: 'border-red-stamp bg-red-stamp text-card hover:border-dark-red-stamp hover:bg-dark-red-stamp',
  secondary: 'border-ink bg-ink text-card hover:bg-ink/90',
  outline: 'border-border bg-card text-ink hover:border-ink/40 hover:bg-paper',
  danger: 'border-red-stamp/40 bg-card text-red-stamp hover:bg-red-stamp hover:text-card',
  ghost: 'border-transparent bg-transparent text-lead hover:bg-bone hover:text-ink',
  success: 'border-active/40 bg-card text-active hover:bg-active/10',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full sm:w-fit',
};

export const BUTTON_ICON = 'size-4 shrink-0 lg:size-4.5';

export const BUTTON_DISABLED = 'disabled:cursor-not-allowed disabled:opacity-50';

/** Botón cuadrado que solo lleva icono. */
export const ICON_BUTTON_SIZE: Record<'sm' | 'md', string> = {
  sm: 'size-9',
  md: 'size-10',
};
