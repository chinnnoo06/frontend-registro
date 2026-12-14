import { HiOutlineCheck, HiOutlineClock, HiOutlineRocketLaunch } from 'react-icons/hi2';

const STEPS = [
  { icon: HiOutlineCheck, title: 'Registro enviado', detail: 'Domingo 10 de enero de 2027 · 17:22', state: 'done' },
  { icon: HiOutlineClock, title: 'Revisión de datos', detail: 'Revisamos tu RFC y la información de tu empresa. Suele tardar menos de un día hábil.', state: 'current' },
  { icon: HiOutlineRocketLaunch, title: 'Lista para operar', detail: 'Das de alta a tu gente y empiezan a registrar desde su celular.', state: 'next' },
] as const;

const DOT = {
  done: 'bg-active text-card',
  current: 'border-2 border-ink bg-card text-foreground ring-4 ring-bone',
  next: 'border border-border bg-paper text-muted-foreground',
} as const;

// Línea de tiempo de la empresa en revisión.
export const ReviewTimeline = () => (
  <ol>
    {STEPS.map(({ icon: Icon, title, detail, state }, index) => (
      <li key={title} className="relative flex gap-5 pb-5 last:pb-0">
        {index < STEPS.length - 1 && (
          <span aria-hidden className={`absolute top-10 left-[1.1875rem] h-[calc(100%-2.75rem)] w-0.5 rounded ${state === 'done' ? 'bg-active' : 'bg-border'}`} />
        )}
        <span className={`grid size-10 shrink-0 place-items-center rounded-full ${DOT[state]}`}>
          <Icon className="size-4.5" aria-hidden />
        </span>
        <div className="pt-1">
          <p className="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-foreground">
            {title}
            {state === 'current' && <span className="rounded-full bg-bone px-2.5 py-1 text-xs font-semibold text-muted-foreground">Ahora</span>}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground tabular-nums">{detail}</p>
        </div>
      </li>
    ))}
  </ol>
);
