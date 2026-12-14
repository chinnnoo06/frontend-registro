import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

// Etiqueta corta (encabezado de un grupo o dato arriba de un título).

type TSectionLabelProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'alert';
  className?: string;
};

const COLOR = {
  primary: 'text-primary',
  secondary: 'text-muted-foreground',
  alert: 'text-alert',
} as const;

export const SectionLabel = ({ children, variant = 'secondary', className = '' }: TSectionLabelProps) => (
  <span className={cn('inline-flex items-center gap-1 text-xs font-medium', COLOR[variant], className)}>{children}</span>
);
