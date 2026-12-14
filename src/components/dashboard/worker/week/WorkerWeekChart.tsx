import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TWeekDay } from '@/types/punch';
import { formatHours } from '@/utils/formatHours';
import { ChartTooltip } from '../../charts/ChartTooltip';

const toHours = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours + minutes / 60;
};

const AXIS = { stroke: 'var(--lead)', fontSize: 12, tickLine: false, axisLine: false } as const;

type TWorkerWeekChartProps = {
  days: TWeekDay[];
};

// Horas de cada día de la semana del trabajador: ordinarias en Tinta cálida y extra en Rojo Sello,
// con la jornada de 8 h como referencia. Al pasar el cursor (o tocar) se ven las horas exactas.
export const WorkerWeekChart = ({ days }: TWorkerWeekChartProps) => {
  const [active, setActive] = useState<number | null>(null);
  const data = days.map((day) => ({
    day: day.day.slice(0, 3),
    ordinary: toHours(day.ordinary),
    overtime: toHours(day.double) + toHours(day.triple),
  }));
  const fade = (index: number) => (active === null || active === index ? 1 : 0.35);

  return (
    <div role="img" aria-label="Tus horas por día de la semana">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={data}
          margin={{ top: 8, right: 4, bottom: 0, left: -20 }}
          onMouseMove={(state) => setActive(typeof state?.activeTooltipIndex === 'number' ? state.activeTooltipIndex : null)}
          onMouseLeave={() => setActive(null)}
        >
          <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 3" />
          <XAxis dataKey="day" {...AXIS} />
          <YAxis {...AXIS} domain={[0, 12]} ticks={[0, 4, 8, 12]} tickFormatter={(value: number) => `${value} h`} />
          <ReferenceLine y={8} stroke="var(--lead)" strokeDasharray="4 4" label={{ value: 'Jornada 8 h', position: 'insideTopRight', fill: 'var(--lead)', fontSize: 11 }} />
          <Tooltip cursor={{ fill: 'var(--chart-cursor)', radius: 6 }} content={<ChartTooltip format={formatHours} showTotal />} />
          <Bar dataKey="ordinary" name="Ordinarias" stackId="hours" fill="var(--chart-base)" maxBarSize={36} animationDuration={600} animationEasing="ease-out">
            {data.map((row, index) => (
              <Cell key={row.day} fillOpacity={fade(index)} className="transition-[fill-opacity] duration-200" />
            ))}
          </Bar>
          <Bar dataKey="overtime" name="Extra" stackId="hours" fill="var(--red-stamp)" radius={[5, 5, 0, 0]} maxBarSize={36} animationDuration={600} animationEasing="ease-out">
            {data.map((row, index) => (
              <Cell key={row.day} fillOpacity={fade(index)} className="transition-[fill-opacity] duration-200" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
