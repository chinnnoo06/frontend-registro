import type { ReactNode } from 'react';
import { HiOutlineCheckCircle, HiOutlineExclamationTriangle, HiOutlineInformationCircle } from 'react-icons/hi2';
import { cn } from '@/utils/cn';

type TNoticeProps = {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  tone?: 'alert' | 'neutral' | 'active';
  className?: string;
};

const TONE = {
  alert: { box: 'border-alert/40 bg-alert/8', title: 'text-alert', icon: HiOutlineExclamationTriangle, iconColor: 'text-alert' },
  neutral: { box: 'bg-card', title: 'text-foreground', icon: HiOutlineInformationCircle, iconColor: 'text-muted-foreground' },
  active: { box: 'border-active/40 bg-active/8', title: 'text-active', icon: HiOutlineCheckCircle, iconColor: 'text-active' },
} as const;

// Aviso con el acabado del Alert de shadcn/ui. El rojo nunca significa error: las alertas van en ámbar.
export const Notice = ({ title, children, action, tone = 'alert', className = '' }: TNoticeProps) => {
  const { box, title: titleColor, icon: Icon, iconColor } = TONE[tone];

  return (
    <div role="status" className={cn('flex flex-col gap-3 rounded-lg border px-4 py-3 text-sm sm:flex-row sm:items-center', box, className)}>
      <div className="flex flex-1 gap-3">
        <Icon className={cn('mt-0.5 size-4 shrink-0', iconColor)} aria-hidden />
        <div className="grid flex-1 gap-1">
          <p className={cn('font-medium', titleColor)}>{title}</p>
          {children && <div className="text-muted-foreground">{children}</div>}
        </div>
      </div>
      {action}
    </div>
  );
};
