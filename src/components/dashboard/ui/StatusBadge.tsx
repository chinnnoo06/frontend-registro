import type { ReactNode } from 'react';
import type { TStatusTone } from '@/types/status';

type TStatusBadgeProps = {
  tone: TStatusTone;
  children: ReactNode;
  className?: string;
};

const TONE: Record<TStatusTone, { chip: string; dot: string }> = {
  active: { chip: 'bg-active/10 text-active', dot: 'bg-active' },
  alert: { chip: 'bg-alert/10 text-alert', dot: 'bg-alert' },
  neutral: { chip: 'bg-bone text-ink', dot: 'bg-lead' },
  muted: { chip: 'bg-bone text-lead', dot: 'bg-lead' },
  ink: { chip: 'bg-ink/8 text-ink', dot: 'bg-ink' },
  primary: { chip: 'bg-red-stamp/10 text-red-stamp', dot: 'bg-red-stamp' },
};

// Estado: punto + texto, nunca solo color.
export const StatusBadge = ({ tone, children, className = '' }: TStatusBadgeProps) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap lg:text-xs ${TONE[tone].chip} ${className}`}>
    <span className={`size-1.5 rounded-full ${TONE[tone].dot}`} aria-hidden />
    {children}
  </span>
);
