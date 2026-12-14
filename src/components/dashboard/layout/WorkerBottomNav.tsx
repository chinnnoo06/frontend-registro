import { NavLink } from 'react-router';
import { WORKER_NAV } from './navigation';

// Navegación inferior de la app del trabajador: cinco destinos con icono y texto.
export const WorkerBottomNav = () => (
  <nav aria-label="Menú" className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:border-x">
    <ul className="grid grid-cols-5">
      {WORKER_NAV.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <NavLink
            to={href}
            end={href === '/trabajador'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-[0.6875rem] font-semibold transition-colors lg:text-[0.6875rem] ${isActive ? 'text-ink' : 'text-lead hover:text-ink'}`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${isActive ? 'bg-ink text-card' : ''}`}>
                  <Icon className="size-4.5 lg:size-4.5" aria-hidden />
                </span>
                {label}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);
