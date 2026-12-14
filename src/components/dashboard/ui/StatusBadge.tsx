import type { ReactNode } from 'react';
import type { TStatusTone } from '@/types/status';
import { cn } from '@/utils/cn';

type TStatusBadgeProps = {
  tone: TStatusTone;
  children: ReactNode;
  className?: string;
};

// Mismo acabado que los Badge outline de la tabla de usuarios de la referencia, con los colores del manual.
const TONE: Record<TStatusTone, string> = {
  active: 'border-active/30 bg-active/10 text-active',
  alert: 'border-alert/30 bg-alert/10 text-alert',
  neutral: 'border-border bg-background text-foreground',
  muted: 'border-border bg-muted text-muted-foreground',
  ink: 'border-foreground/20 bg-foreground/5 text-foreground',
  primary: 'border-primary/30 bg-primary/10 text-primary',
};

// Estado: texto dentro de la etiqueta, nunca solo color.
export const StatusBadge = ({ tone, children, className = '' }: TStatusBadgeProps) => (
  <span className={cn('inline-flex w-fit shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap', TONE[tone], className)}>
    {children}
  </span>
);
