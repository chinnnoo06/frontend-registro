import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Une clases de Tailwind y resuelve conflictos (lo usan los componentes de shadcn/ui).
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
