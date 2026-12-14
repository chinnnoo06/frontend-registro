import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { LinkButton } from '../ui/buttons/LinkButton';
import { BUTTON_ICON } from '../ui/buttons/styles';

type TContactCardProps = {
  title: string;
  text: string;
};

// Tarjeta para escribir por WhatsApp o cerrar sesión desde una pantalla de estado.
export const ContactCard = ({ title, text }: TContactCardProps) => (
  <div className="mt-10 rounded-xl border border-border bg-paper p-5">
    <p className="text-sm font-semibold text-ink lg:text-sm">{title}</p>
    <p className="mt-1 text-sm text-lead lg:text-sm">{text}</p>
    <div className="mt-5 flex flex-wrap gap-2.5">
      <LinkButton href="https://wa.me/" variant="outline">
        <HiOutlineChatBubbleLeftRight className={BUTTON_ICON} aria-hidden /> Escribir por WhatsApp
      </LinkButton>
      <LinkButton href="/iniciar-sesion" variant="ghost">Cerrar sesión</LinkButton>
    </div>
  </div>
);
