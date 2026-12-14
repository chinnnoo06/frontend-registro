import { NavLink } from 'react-router';

type TWorkerTabsProps = {
  workerId: string;
};

const TABS = [
  { label: 'Datos', path: '' },
  { label: 'Semana', path: '/semana' },
  { label: 'Registros', path: '/registros' },
  { label: 'Embarazo y lactancia', path: '/condiciones' },
];

// Pestañas del detalle de un trabajador.
export const WorkerTabs = ({ workerId }: TWorkerTabsProps) => (
  <nav aria-label="Secciones del trabajador" className="flex gap-1 overflow-x-auto border-b border-border px-5 lg:px-10">
    {TABS.map(({ label, path }) => (
      <NavLink
        key={label}
        to={`/empresa/trabajadores/${workerId}${path}`}
        end
        className={({ isActive }) =>
          `relative shrink-0 px-2.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors lg:text-sm ${isActive ? 'text-ink after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:rounded-full after:bg-red-stamp' : 'text-lead hover:text-ink'}`
        }
      >
        {label}
      </NavLink>
    ))}
  </nav>
);
