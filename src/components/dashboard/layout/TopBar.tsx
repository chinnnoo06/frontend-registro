import { Link, useLocation } from 'react-router';
import { HiOutlineBars3, HiOutlineBell, HiOutlineChevronRight, HiOutlineQuestionMarkCircle } from 'react-icons/hi2';
import { IconButton } from '../ui/buttons/IconButton';
import { findNavItem, type TNavGroup } from './navigation';

type TTopBarProps = {
  groups: TNavGroup[];
  section: string;
  homeHref: string;
  onOpenMenu: () => void;
  notifications?: { href: string; unread: number };
};

const ICON_LINK = 'relative grid size-10 place-items-center rounded-lg text-lead transition-colors hover:bg-bone hover:text-ink';

// Barra superior: menú (celular), ruta, ayuda y campana de notificaciones con contador.
export const TopBar = ({ groups, section, homeHref, onOpenMenu, notifications }: TTopBarProps) => {
  const { pathname } = useLocation();
  const current = findNavItem(groups, pathname);

  return (
    <div className="sticky top-0 z-30 flex h-16 items-center gap-2.5 border-b border-border bg-paper/90 px-5 backdrop-blur-md lg:px-10">
      <IconButton aria-label="Abrir menú" onClick={onOpenMenu} className="-ms-2.5 lg:hidden">
        <HiOutlineBars3 className="size-5 lg:size-5" aria-hidden />
      </IconButton>
      <nav aria-label="Ruta" className="flex min-w-0 items-center gap-1 text-sm lg:text-sm">
        <Link to={homeHref} className="hidden text-lead hover:text-ink sm:inline">{section}</Link>
        <HiOutlineChevronRight className="hidden size-3.5 text-lead/60 sm:inline lg:size-3.5" aria-hidden />
        <span className="truncate font-semibold text-ink">{current?.label}</span>
      </nav>

      <div className="ms-auto flex items-center gap-1">
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="Ayuda por WhatsApp" className={ICON_LINK}>
          <HiOutlineQuestionMarkCircle className="size-5 lg:size-5.5" aria-hidden />
        </a>
        {notifications && (
          <Link to={notifications.href} aria-label={`Notificaciones: ${notifications.unread} sin leer`} className={ICON_LINK}>
            <HiOutlineBell className="size-5 lg:size-5.5" aria-hidden />
            {notifications.unread > 0 && (
              <span className="absolute top-1 end-1 grid min-w-4.5 place-items-center rounded-full bg-red-stamp px-1 text-[0.625rem] leading-4.5 font-bold text-card ring-2 ring-paper lg:text-[0.625rem]">
                {notifications.unread}
              </span>
            )}
          </Link>
        )}
      </div>
    </div>
  );
};
