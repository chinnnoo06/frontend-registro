import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router';
import { HiOutlineXMark } from 'react-icons/hi2';
import { IconButton } from '../ui/buttons/IconButton';
import { SectionLabel } from '../ui/SectionLabel';
import { Logo } from './Logo';
import type { TNavGroup } from './navigation';

type TSidebarProps = {
  groups: TNavGroup[];
  homeHref: string;
  context: { initials: string; title: string; subtitle: string };
  footer: ReactNode;
  /** Solo en celular: el menú se abre encima del contenido. */
  open: boolean;
  onClose: () => void;
};

// Menú lateral del dueño y del admin: fijo en escritorio, cajón en celular.
export const Sidebar = ({ groups, homeHref, context, footer, open, onClose }: TSidebarProps) => (
  <>
    {open && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={onClose} aria-hidden />}
    <aside
      className={`fixed inset-y-0 start-0 z-50 flex w-70 flex-col border-e border-border bg-card transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
        <Link to={homeHref} aria-label="Jormenda, inicio">
          <Logo className="h-7" />
        </Link>
        <IconButton aria-label="Cerrar menú" size="sm" onClick={onClose} className="lg:hidden">
          <HiOutlineXMark className="size-5 lg:size-5" aria-hidden />
        </IconButton>
      </div>

      <nav aria-label="Menú principal" className="flex-1 overflow-y-auto px-2.5 py-5">
        <div className="mx-1 mb-5 flex items-center gap-2.5 rounded-lg border border-border bg-paper p-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-ink text-[0.6875rem] font-bold text-card lg:text-[0.6875rem]">{context.initials}</span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold text-ink lg:text-sm">{context.title}</span>
            <span className="block truncate text-xs text-lead lg:text-xs">{context.subtitle}</span>
          </span>
        </div>

        {groups.map((group) => (
          <div key={group.label} className="mb-5">
            <SectionLabel className="px-2.5 pb-2.5 opacity-80">{group.label}</SectionLabel>
            <ul className="space-y-1">
              {group.items.map(({ label, href, icon: Icon, count }) => (
                <li key={href}>
                  <NavLink
                    to={href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `relative flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors lg:text-[0.9375rem] ${isActive ? 'bg-bone font-semibold text-ink before:absolute before:inset-y-2.5 before:-start-2.5 before:w-[3px] before:rounded-full before:bg-red-stamp' : 'text-ink/75 hover:bg-bone/60 hover:text-ink'}`
                    }
                  >
                    <Icon className="size-4.5 shrink-0 lg:size-5" aria-hidden />
                    <span className="flex-1 truncate">{label}</span>
                    {!!count && (
                      <span className="rounded-full bg-ink px-1.5 text-[0.6875rem] leading-[1.125rem] font-semibold text-card tabular-nums lg:text-[0.6875rem]">
                        {count}
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-2.5 border-t border-border p-2.5">{footer}</div>
    </aside>
  </>
);
