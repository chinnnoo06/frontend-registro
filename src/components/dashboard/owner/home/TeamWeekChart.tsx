import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatHours } from '@/utils/formatHours';
import { TEAM_WEEK_CHART } from '@/utils/data/weeklyCut';
import { ChartTooltip } from '../../charts/ChartTooltip';

const SERIES = [
  { key: 'ordinary', name: 'Ordinarias', color: 'var(--ink)' },
  { key: 'overtime', name: 'Extra', color: 'var(--red-stamp)' },
] as const;

// Horas de toda la plantilla por día (como «Overview» de la referencia): ordinarias en Tinta y extra en Rojo Sello.
// Al pasar el cursor se ven las horas exactas de cada tipo y el total del día.
export const TeamWeekChart = () => (
  <div>
    <div className="mb-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
      {SERIES.map((serie) => (
        <span key={serie.key} className="flex items-center gap-2">
          <span className="size-2.5 rounded-[2px]" style={{ background: serie.color }} /> {serie.name}
        </span>
      ))}
    </div>
    <div role="img" aria-label="Horas de la plantilla por día de la semana">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={TEAM_WEEK_CHART} margin={{ top: 4, right: 4, bottom: 0, left: -12 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 3" />
          <XAxis dataKey="day" stroke="var(--lead)" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="var(--lead)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value: number) => `${value} h`} />
          <Tooltip cursor={{ fill: 'var(--bone)', opacity: 0.6 }} content={<ChartTooltip format={formatHours} showTotal />} />
          {SERIES.map((serie, index) => (
            <Bar
              key={serie.key}
              dataKey={serie.key}
              name={serie.name}
              stackId="hours"
              fill={serie.color}
              radius={index === SERIES.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
              maxBarSize={44}
              animationDuration={500}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);
