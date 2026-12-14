import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { HiOutlineArrowRightOnRectangle, HiOutlineChevronUpDown, HiOutlineUserCircle } from 'react-icons/hi2';
import { Avatar } from '../ui/Avatar';

type TUserMenuProps = {
  name: string;
  detail: string;
  initials: string;
  profileHref?: string;
  logoutHref: string;
};

// Usuario al pie del menú lateral, con su perfil y cerrar sesión.
export const UserMenu = ({ name, detail, initials, profileHref, logoutHref }: TUserMenuProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => !ref.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const itemClass = 'flex items-center gap-2.5 rounded-md px-2.5 py-2.5 text-sm text-ink transition-colors hover:bg-bone lg:text-sm';

  return (
    <div ref={ref} className="relative">
      {open && (
        <div className="absolute inset-x-0 bottom-full mb-1 rounded-lg border border-border bg-card p-1">
          <div className="border-b border-border px-2.5 py-2.5">
            <p className="text-sm font-semibold text-ink lg:text-sm">{name}</p>
            <p className="truncate text-xs text-lead lg:text-xs">{detail}</p>
          </div>
          {profileHref && (
            <Link to={profileHref} className={itemClass} onClick={() => setOpen(false)}>
              <HiOutlineUserCircle className="size-4 lg:size-4.5" aria-hidden /> Mi perfil
            </Link>
          )}
          <Link to={logoutHref} className={itemClass}>
            <HiOutlineArrowRightOnRectangle className="size-4 lg:size-4.5" aria-hidden /> Cerrar sesión
          </Link>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg p-2.5 text-start transition-colors hover:bg-bone"
      >
        <Avatar initials={initials} size="md" />
        <span className="grid min-w-0 flex-1 leading-tight">
          <span className="truncate text-sm font-semibold text-ink lg:text-sm">{name}</span>
          <span className="truncate text-xs text-lead lg:text-xs">{detail}</span>
        </span>
        <HiOutlineChevronUpDown className="size-4 shrink-0 text-lead lg:size-4" aria-hidden />
      </button>
    </div>
  );
};
