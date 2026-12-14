import type { ReactNode } from 'react';
import { HiOutlineCheckCircle, HiOutlineEnvelopeOpen, HiOutlineExclamationTriangle, HiOutlineLinkSlash, HiOutlineNoSymbol } from 'react-icons/hi2';
import { SectionTitle } from '../ui/SectionTitle';

type TAuthResultProps = {
  tone: 'success' | 'mail' | 'expired' | 'blocked' | 'alert';
  title: string;
  children: ReactNode;
  actions?: ReactNode;
};

const TONE = {
  success: { icon: HiOutlineCheckCircle, box: 'bg-active/10 text-active' },
  mail: { icon: HiOutlineEnvelopeOpen, box: 'bg-ink/8 text-ink' },
  expired: { icon: HiOutlineLinkSlash, box: 'bg-alert/10 text-alert' },
  blocked: { icon: HiOutlineNoSymbol, box: 'bg-alert/10 text-alert' },
  alert: { icon: HiOutlineExclamationTriangle, box: 'bg-alert/10 text-alert' },
} as const;

// Resultado de un enlace o envío: éxito, revisa tu correo, enlace vencido o usado, acceso bloqueado.
export const AuthResult = ({ tone, title, children, actions }: TAuthResultProps) => {
  const { icon: Icon, box } = TONE[tone];

  return (
    <div>
      <span className={`grid size-15 place-items-center rounded-2xl ${box}`}>
        <Icon className="size-7 lg:size-8" aria-hidden />
      </span>
      <SectionTitle size="hero" className="mt-5">{title}</SectionTitle>
      <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-lead lg:text-base">{children}</div>
      {actions && <div className="mt-10 flex flex-col gap-2.5">{actions}</div>}
    </div>
  );
};
