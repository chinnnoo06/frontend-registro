import { HiOutlineCheck } from 'react-icons/hi2';

type TRegisterStepperProps = {
  steps: readonly string[];
  current: number;
};

// Avance del registro en pasos: hechos en Tinta, el actual en Rojo Sello.
export const RegisterStepper = ({ steps, current }: TRegisterStepperProps) => (
  <ol className="mb-10 flex items-center gap-2.5" aria-label="Pasos del registro">
    {steps.map((step, index) => {
      const done = index < current;
      const active = index === current;
      return (
        <li key={step} className="flex flex-1 items-center gap-2.5" aria-current={active ? 'step' : undefined}>
          <span
            className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums ${done ? 'bg-ink text-card' : active ? 'bg-red-stamp text-card' : 'border border-border bg-card text-muted-foreground'}`}
          >
            {done ? <HiOutlineCheck className="size-3.5" strokeWidth={3} aria-hidden /> : index + 1}
          </span>
          <span className={`hidden text-sm font-semibold sm:inline ${active ? 'text-foreground' : 'text-muted-foreground'}`}>{step}</span>
          {index < steps.length - 1 && <span className={`h-px flex-1 ${done ? 'bg-ink' : 'bg-border'}`} />}
        </li>
      );
    })}
  </ol>
);
