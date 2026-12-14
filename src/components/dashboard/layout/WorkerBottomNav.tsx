import { Link, useLocation } from 'react-router';
import { WORKER_NAV } from './navigation';
import { cn } from '@/utils/cn';

const ITEMS = WORKER_NAV[0].items.filter((item) => item.url !== '/trabajador/notificaciones');

// Barra inferior de la app del trabajador en celular (en escritorio se usa la barra lateral).
export const WorkerBottomNav = () => {
  const { pathname } = useLocation();

  return (
    <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {ITEMS.map((item) => {
          const active = item.url === '/trabajador' ? pathname === item.url : pathname.startsWith(item.url);
          return (
            <li key={item.url}>
              <Link
                to={item.url}
                aria-current={active ? 'page' : undefined}
                className={cn('flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground transition-colors', active && 'text-primary')}
              >
                <item.icon className="size-5" aria-hidden />
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
