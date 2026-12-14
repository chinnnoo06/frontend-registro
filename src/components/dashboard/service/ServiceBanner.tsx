import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import type { TServiceBannerState } from '@/types/layout';
import { PLAN } from '@/utils/data/company';
import { BUTTON_ICON } from '../ui/buttons/styles';
import { LinkButton } from '../ui/buttons/LinkButton';

type TServiceBannerProps = {
  state: TServiceBannerState;
};

const CONTENT = {
  expiring: {
    title: `Tu servicio vence el ${PLAN.expiresAt}`,
    text: `Faltan ${PLAN.daysLeft} días. Renueva por WhatsApp para que tu gente siga marcando sin interrupciones.`,
    box: 'border-alert/30 bg-alert/6',
    titleColor: 'text-alert',
  },
  grace: {
    title: 'Tu servicio está en periodo de gracia',
    text: `Venció el ${PLAN.expiresAt}. Tienes ${PLAN.graceDays} días para renovar; después solo podrás consultar.`,
    box: 'border-alert/40 bg-alert/10',
    titleColor: 'text-alert',
  },
  expired: {
    title: 'Tu servicio venció: solo puedes consultar',
    text: 'Tu gente no puede marcar y no puedes crear, editar ni borrar nada. Renueva por WhatsApp para reactivarlo.',
    box: 'border-ink bg-ink text-card',
    titleColor: 'text-card',
  },
} as const;

// Banner de servicio por vencer (desde 15 días antes), en gracia o vencido (fijo arriba del contenido).
export const ServiceBanner = ({ state }: TServiceBannerProps) => {
  const { title, text, box, titleColor } = CONTENT[state];

  return (
    <div role="status" className={`flex flex-col gap-2.5 border-b px-5 py-2.5 sm:flex-row sm:items-center lg:px-10 ${box} ${state === 'expired' ? 'sticky top-16 z-20' : ''}`}>
      <div className="flex-1">
        <p className={`text-sm font-semibold lg:text-sm ${titleColor}`}>{title}</p>
        <p className={`text-xs lg:text-sm ${state === 'expired' ? 'text-card/80' : 'text-ink/80'}`}>{text}</p>
      </div>
      <LinkButton href="https://wa.me/" variant={state === 'expired' ? 'primary' : 'outline'} size="sm">
        <HiOutlineChatBubbleLeftRight className={BUTTON_ICON} aria-hidden /> Renovar por WhatsApp
      </LinkButton>
    </div>
  );
};
