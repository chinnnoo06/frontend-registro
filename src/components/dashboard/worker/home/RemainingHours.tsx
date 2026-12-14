import { ProgressBar } from '../../ui/ProgressBar';

const ROWS = [
  { label: 'Hoy', done: '5:42', limit: '8:00', left: '2:18', value: 71 },
  { label: 'Esta semana', done: '5:42', limit: '46:00', left: '40:18', value: 12 },
];

// Cuánto le falta para su límite del día y de la semana.
export const RemainingHours = () => (
  <section className="grid grid-cols-2 gap-2.5">
    {ROWS.map((row) => (
      <div key={row.label} className="rounded-xl border border-border bg-card p-5">
        <p className="text-xs text-muted-foreground">{row.label}</p>
        <p className="mt-1 text-xl font-bold text-foreground tabular-nums">
          {row.done}
          <span className="text-sm font-normal text-muted-foreground"> / {row.limit}</span>
        </p>
        <ProgressBar value={row.value} tone={row.value >= 85 ? 'alert' : 'ink'} label={`Horas de ${row.label.toLowerCase()} contra el límite`} className="mt-2.5" />
        <p className="mt-2.5 text-xs text-muted-foreground">Te faltan <span className="font-semibold text-foreground tabular-nums">{row.left}</span></p>
      </div>
    ))}
  </section>
);
