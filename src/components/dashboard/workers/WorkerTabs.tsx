import { NavLink } from 'react-router';
import { cn } from '@/utils/cn';

type TWorkerTabsProps = {
  workerId: string;
};

const TABS = [
  { label: 'Datos', path: '' },
  { label: 'Semana', path: '/semana' },
  { label: 'Registros', path: '/registros' },
  { label: 'Embarazo y lactancia', path: '/condiciones' },
];

// Pestañas del detalle de un trabajador, con el acabado de los Tabs de la referencia (cada una con su ruta).
export const WorkerTabs = ({ workerId }: TWorkerTabsProps) => (
  <div className="w-full overflow-x-auto pb-2">
    <nav aria-label="Secciones del trabajador" className="inline-flex h-9 items-center rounded-lg bg-muted p-[3px] text-muted-foreground">
      {TABS.map(({ label, path }) => (
        <NavLink
          key={label}
          to={`/empresa/trabajadores/${workerId}${path}`}
          end
          className={({ isActive }) =>
            cn(
              'inline-flex h-full shrink-0 items-center rounded-md border border-transparent px-3 text-sm font-medium whitespace-nowrap transition-colors',
              isActive ? 'bg-background text-foreground shadow-sm dark:border-input dark:bg-input/30' : 'hover:text-foreground',
            )
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  </div>
);
