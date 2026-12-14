import { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts';
import type { PieSectorShapeProps } from 'recharts/types/polar/Pie';

type TTeamStatusDonutProps = {
  working: number;
  onBreak: number;
  offShift: number;
};

type TSlice = { name: string; value: number; color: string; hint: string };

// Dona con el estado de la plantilla ahora: trabajando (verde), en descanso (ámbar) y fuera de turno (Plomo).
// Al centro, cuántos están trabajando; al pasar el cursor, la rebanada crece y se ve su número y porcentaje.
export const TeamStatusDonut = ({ working, onBreak, offShift }: TTeamStatusDonutProps) => {
  const [active, setActive] = useState<number | null>(null);
  const slices: TSlice[] = [
    { name: 'Trabajando', value: working, color: 'var(--active)', hint: 'marcaron entrada' },
    { name: 'En descanso', value: onBreak, color: 'var(--alert)', hint: 'con descanso abierto' },
    { name: 'Fuera de turno', value: offShift, color: 'var(--lead)', hint: 'sin jornada abierta' },
  ];
  const total = working + onBreak + offShift;
  const percent = (value: number) => (total ? Math.round((value / total) * 100) : 0);
  const focus = active === null ? null : slices[active];

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[200px_1fr] lg:grid-cols-1 2xl:grid-cols-[200px_1fr]">
      <div className="relative mx-auto size-[200px]" role="img" aria-label={`${working} trabajando, ${onBreak} en descanso y ${offShift} fuera de turno, de ${total} activos`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={() => null} />
            <Pie
              data={slices}
              dataKey="value"
              nameKey="name"
              innerRadius={64}
              outerRadius={88}
              paddingAngle={2}
              cornerRadius={4}
              stroke="var(--card)"
              strokeWidth={2}
              startAngle={90}
              endAngle={-270}
              animationDuration={700}
              animationEasing="ease-out"
              shape={(props: PieSectorShapeProps) => {
                const grow = active === props.index;
                return <Sector {...props} outerRadius={(props.outerRadius ?? 88) + (grow ? 6 : 0)} fillOpacity={active === null || grow ? 1 : 0.35} className="transition-[fill-opacity] duration-200" />;
              }}
              onMouseEnter={(_, index) => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              {slices.map((slice) => (
                <Cell key={slice.name} fill={slice.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <p className="cifra text-3xl font-bold">{focus ? focus.value : working}</p>
          <p className="text-xs text-muted-foreground">{focus ? `${focus.name.toLowerCase()} · ${percent(focus.value)} %` : `trabajando de ${total}`}</p>
        </div>
      </div>

      <ul className="space-y-1">
        {slices.map((slice, index) => (
          <li key={slice.name}>
            <button
              type="button"
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-start text-sm transition-colors hover:bg-accent ${active === index ? 'bg-accent' : ''}`}
            >
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: slice.color }} aria-hidden />
              <span className="flex-1">
                <span className="font-medium">{slice.name}</span>
                <span className="block text-xs text-muted-foreground">{slice.hint}</span>
              </span>
              <span className="cifra font-semibold">{slice.value}</span>
              <span className="cifra w-10 text-end text-xs text-muted-foreground">{percent(slice.value)} %</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
