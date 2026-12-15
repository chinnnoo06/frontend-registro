import { useState } from 'react';
import { HiOutlineArrowTrendingDown, HiOutlineArrowTrendingUp } from 'react-icons/hi2';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatHours } from '@/utils/formatHours';
import { OVERTIME_TREND } from '@/utils/data/weeklyCut';
import { ChartTooltip } from '../../charts/ChartTooltip';

const AXIS = { stroke: 'var(--lead)', fontSize: 12, tickLine: false, axisLine: false } as const;

const SERIES = [
  { key: 'double', name: 'Dobles', color: 'var(--chart-base)' },
  { key: 'triple', name: 'Triples', color: 'var(--red-stamp)' },
] as const;

const total = (row: (typeof OVERTIME_TREND)[number]) => row.double + row.triple;

// Horas extra de la plantilla en las últimas 8 semanas: dobles en Tinta cálida y triples en Rojo Sello.
// Arriba, cuánto cambió esta semana contra la anterior; al pasar el cursor, las horas exactas de cada semana.
export const OvertimeTrendChart = () => {
  const [hidden, setHidden] = useState<string[]>([]);
  const last = OVERTIME_TREND.at(-1)!;
  const previous = OVERTIME_TREND.at(-2)!;
  const change = total(last) - total(previous);
  const up = change > 0;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="cifra text-2xl font-bold">{formatHours(total(last))}</p>
          <p className={`flex items-center gap-1 text-sm ${up ? 'text-primary' : 'text-active'}`}>
            {up ? <HiOutlineArrowTrendingUp className="size-4" aria-hidden /> : <HiOutlineArrowTrendingDown className="size-4" aria-hidden />}
            <span className="cifra">{up ? '+' : '−'}{formatHours(Math.abs(change))}</span>
            <span className="text-muted-foreground">contra la semana anterior</span>
          </p>
        </div>
        <div className="flex gap-2" role="group" aria-label="Mostrar u ocultar series">
          {SERIES.map((serie) => {
            const off = hidden.includes(serie.key);
            return (
              <button
                key={serie.key}
                type="button"
                aria-pressed={!off}
                onClick={() => setHidden((list) => (off ? list.filter((key) => key !== serie.key) : [...list, serie.key]))}
                className={`flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs transition-opacity hover:bg-accent ${off ? 'opacity-45' : ''}`}
              >
                <span className="size-2.5 rounded-[3px]" style={{ background: serie.color }} aria-hidden />
                {serie.name}
              </button>
            );
          })}
        </div>
      </div>

      <div role="img" aria-label="Horas extra de la plantilla en las últimas 8 semanas">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={OVERTIME_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -12 }}>
            <defs>
              {SERIES.map((serie) => (
                <linearGradient key={serie.key} id={`fill-${serie.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={serie.color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={serie.color} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis dataKey="week" {...AXIS} />
            <YAxis {...AXIS} tickFormatter={(value: number) => `${value} h`} />
            <Tooltip
              cursor={{ stroke: 'var(--lead)', strokeDasharray: '4 4' }}
              content={<ChartTooltip format={formatHours} labelFormat={(week) => `Semana del ${OVERTIME_TREND.find((row) => row.week === week)?.label ?? week}`} showTotal />}
            />
            {SERIES.filter((serie) => !hidden.includes(serie.key)).map((serie) => (
              <Area
                key={serie.key}
                type="monotone"
                dataKey={serie.key}
                name={serie.name}
                stackId="overtime"
                stroke={serie.color}
                strokeWidth={2}
                fill={`url(#fill-${serie.key})`}
                activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--card)' }}
                animationDuration={700}
                animationEasing="ease-out"
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Toca «Dobles» o «Triples» para ocultarlas. Pasa el cursor por una semana para ver sus horas exactas.</p>
    </div>
  );
};
