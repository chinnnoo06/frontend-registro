import type { ReactNode } from 'react';
import { HiOutlineExclamationTriangle, HiOutlineInformationCircle, HiOutlineCheckCircle } from 'react-icons/hi2';

type TNoticeProps = {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  tone?: 'alert' | 'neutral' | 'active';
  className?: string;
};

const TONE = {
  alert: { box: 'border-alert/30 bg-alert/6', title: 'text-alert', icon: HiOutlineExclamationTriangle, iconColor: 'text-alert' },
  neutral: { box: 'border-border bg-paper', title: 'text-ink', icon: HiOutlineInformationCircle, iconColor: 'text-lead' },
  active: { box: 'border-active/30 bg-active/6', title: 'text-active', icon: HiOutlineCheckCircle, iconColor: 'text-active' },
} as const;

// Aviso con icono. El rojo nunca significa error: las alertas van en ámbar.
export const Notice = ({ title, children, action, tone = 'alert', className = '' }: TNoticeProps) => {
  const { box, title: titleColor, icon: Icon, iconColor } = TONE[tone];

  return (
    <div role="status" className={`flex flex-col gap-2.5 rounded-lg border p-5 sm:flex-row sm:items-center ${box} ${className}`}>
      <Icon className={`size-5 shrink-0 lg:size-5 ${iconColor}`} aria-hidden />
      <div className="flex-1">
        <p className={`text-sm font-semibold lg:text-sm ${titleColor}`}>{title}</p>
        {children && <div className="mt-1 text-sm text-ink/80 lg:text-sm">{children}</div>}
      </div>
      {action}
    </div>
  );
};
