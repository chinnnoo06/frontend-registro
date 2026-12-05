import type { TButtonVariant, TButtonWidth } from './types';

export const BUTTON_BASE =
  'group inline-flex items-center justify-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors duration-300 lg:text-base cursor-pointer';

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary:         'border-red-stamp bg-red-stamp text-paper hover:border-dark-red-stamp hover:bg-dark-red-stamp',
  secondary:       'border-ink bg-ink text-paper hover:border-red-stamp hover:bg-red-stamp',
  outline:         'border-ink bg-transparent text-ink hover:border-red-stamp hover:bg-red-stamp hover:text-paper',
  'outline-light': 'border-paper bg-transparent text-paper hover:border-red-stamp hover:bg-red-stamp',
};

export const BUTTON_VARIANT_STATIC: Record<TButtonVariant, string> = {
  primary:         'border-red-stamp bg-red-stamp text-paper',
  secondary:       'border-ink bg-ink text-paper',
  outline:         'border-ink bg-transparent text-ink',
  'outline-light': 'border-paper bg-transparent text-paper',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full small:w-fit',
};

export const BUTTON_ICON =
  'size-4 shrink-0 stroke-1 lg:size-4.5';
