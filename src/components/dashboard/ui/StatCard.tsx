import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { FADE_UP } from '@/utils/motion/variants';
import { CountUp } from './CountUp';
import { Tooltip, TooltipContent, TooltipTrigger } from './shadcn/tooltip';

type TStatCardProps = {
  label: string;
  /** Un número cuenta hasta su valor al aparecer. */
  value: ReactNode;
  caption?: ReactNode;
  icon?: ReactNode;
  /** Qué significa la cifra (se ve al pasar el cursor por el icono). */
  hint?: string;
  /** Una sola cifra por vista va en rojo: la que hay que mirar. */
  highlight?: boolean;
  className?: string;
  style?: CSSProperties;
};

// Tarjeta de métrica como las del inicio de la referencia: título, icono, cifra y comparación.
export const StatCard = ({ label, value, caption, icon, hint, highlight = false, className = '', style }: TStatCardProps) => {
  const iconNode = icon && <span className={cn('[&_svg]:size-4', highlight ? 'text-primary' : 'text-muted-foreground')}>{icon}</span>;

  return (
    <div style={style} className={cn('flex flex-col gap-2 rounded-xl border bg-card px-6 py-5 text-card-foreground shadow-sm transition-colors hover:border-foreground/20', FADE_UP, className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">{label}</p>
        {hint && iconNode ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" className="cursor-help" aria-label={hint}>{iconNode}</button>
            </TooltipTrigger>
            <TooltipContent className="max-w-60">{hint}</TooltipContent>
          </Tooltip>
        ) : (
          iconNode
        )}
      </div>
      <div className={cn('cifra text-2xl font-bold', highlight && 'text-primary')}>{typeof value === 'number' ? <CountUp value={value} /> : value}</div>
      {caption && <div className="text-xs text-muted-foreground">{caption}</div>}
    </div>
  );
};
