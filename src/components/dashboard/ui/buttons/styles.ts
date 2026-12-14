import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';

// Estilos compartidos por los botones del dashboard (ActionButton, LinkButton, IconButton).
// Mismo acabado que la versión anterior (base de shadcn/ui) con los colores del manual.

export const BUTTON_BASE =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export const BUTTON_SIZE: Record<TButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-11 px-4 text-sm sm:h-9',
  lg: 'h-10 px-6 text-sm',
  xl: 'h-14 rounded-lg px-6 text-base',
};

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground shadow-xs hover:bg-dark-red-stamp',
  secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
  outline: 'border-border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
  danger: 'bg-destructive text-white shadow-xs hover:bg-destructive/90',
  ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
  success: 'bg-active text-white shadow-xs hover:bg-active/90',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full sm:w-fit',
};

export const BUTTON_ICON = 'size-4 shrink-0';

export const BUTTON_DISABLED = 'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

/** Botón cuadrado que solo lleva icono. */
export const ICON_BUTTON_SIZE: Record<'sm' | 'md', string> = {
  sm: 'size-8',
  md: 'size-9',
};
