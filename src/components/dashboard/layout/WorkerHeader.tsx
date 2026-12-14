import { Link } from 'react-router';
import { HiOutlineBell } from 'react-icons/hi2';
import { Logo } from './Logo';

type TWorkerHeaderProps = {
  name: string;
  company: string;
  unread: number;
};

// Encabezado de la app del trabajador (celular primero).
export const WorkerHeader = ({ name, company, unread }: TWorkerHeaderProps) => (
  <header className="sticky top-0 z-20 flex h-16 items-center gap-2.5 border-b border-border bg-paper/90 px-5 backdrop-blur">
    <Logo variant="isotype" />
    <div className="min-w-0 flex-1 leading-tight">
      <p className="truncate text-sm font-semibold text-ink lg:text-base">{name}</p>
      <p className="truncate text-xs text-lead lg:text-xs">{company}</p>
    </div>
    <Link
      to="/trabajador/notificaciones"
      aria-label={`Notificaciones: ${unread} sin leer`}
      className="relative grid size-10 place-items-center rounded-full text-lead transition-colors hover:bg-bone hover:text-ink"
    >
      <HiOutlineBell className="size-5.5 lg:size-5.5" aria-hidden />
      {unread > 0 && (
        <span className="absolute top-1 end-1 grid min-w-4.5 place-items-center rounded-full bg-red-stamp px-1 text-[0.625rem] leading-4.5 font-bold text-card ring-2 ring-paper lg:text-[0.625rem]">
          {unread}
        </span>
      )}
    </Link>
  </header>
);
