import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatHours } from '@/utils/formatHours';
import { TEAM_WEEK_CHART, WEEKLY_CUT } from '@/utils/data/weeklyCut';
import { ChartTooltip } from '../../charts/ChartTooltip';
import { Tabs, TabsList, TabsTrigger } from '../../ui/shadcn/tabs';

const BASE = 'var(--chart-base)';
const EXTRA = 'var(--red-stamp)';
const CURSOR = 'var(--chart-cursor)';
const AXIS = { stroke: 'var(--lead)', fontSize: 12, tickLine: false, axisLine: false } as const;

const toHours = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours + minutes / 60;
};

const BY_PERSON = WEEKLY_CUT.map((row) => ({
  name: row.name.split(' ').slice(0, 2).join(' '),
  ordinary: toHours(row.ordinary),
  overtime: toHours(row.double) + toHours(row.triple),
})).sort((a, b) => b.ordinary + b.overtime - (a.ordinary + a.overtime));

const sum = (rows: { ordinary: number; overtime: number }[], key: 'ordinary' | 'overtime') => rows.reduce((total, row) => total + row[key], 0);

type TView = 'day' | 'person';

// Horas de la plantilla («Overview» de la referencia) con la paleta del manual: horas ordinarias en Tinta cálida
// y extra en Rojo Sello. Al pasar el cursor, la barra se resalta, las demás se atenúan y se ven las horas exactas.
export const TeamWeekChart = () => {
  const [view, setView] = useState<TView>('day');
  const [active, setActive] = useState<number | null>(null);
  const rows = view === 'day' ? TEAM_WEEK_CHART : BY_PERSON;

  const legend = [
    { name: 'Ordinarias', color: BASE, total: sum(rows, 'ordinary') },
    { name: 'Extra', color: EXTRA, total: sum(rows, 'overtime') },
  ];

  const fadeFor = (index: number) => (active === null || active === index ? 1 : 0.35);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {legend.map((item) => (
            <span key={item.name} className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2.5 rounded-[3px]" style={{ background: item.color }} aria-hidden />
              {item.name}
              <span className="cifra font-medium text-foreground">{formatHours(item.total)}</span>
            </span>
          ))}
        </div>
        <Tabs value={view} onValueChange={(value) => { setView(value as TView); setActive(null); }}>
          <TabsList className="h-8">
            <TabsTrigger value="day" className="text-xs">Por día</TabsTrigger>
            <TabsTrigger value="person" className="text-xs">Por persona</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div role="img" aria-label={view === 'day' ? 'Horas de la plantilla por día de la semana' : 'Horas de cada trabajador en la semana'}>
        <ResponsiveContainer width="100%" height={view === 'day' ? 300 : Math.max(300, BY_PERSON.length * 30)}>
          {view === 'day' ? (
            <BarChart data={TEAM_WEEK_CHART} margin={{ top: 4, right: 4, bottom: 0, left: -12 }} onMouseMove={(state) => setActive(typeof state?.activeTooltipIndex === 'number' ? state.activeTooltipIndex : null)} onMouseLeave={() => setActive(null)}>
              <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis dataKey="day" {...AXIS} />
              <YAxis {...AXIS} tickFormatter={(value: number) => `${value} h`} />
              <Tooltip cursor={{ fill: CURSOR, radius: 6 }} content={<ChartTooltip format={formatHours} showTotal />} />
              <Bar dataKey="ordinary" name="Ordinarias" stackId="hours" fill={BASE} maxBarSize={44} animationDuration={600} animationEasing="ease-out">
                {TEAM_WEEK_CHART.map((row, index) => (
                  <Cell key={row.day} fillOpacity={fadeFor(index)} className="transition-[fill-opacity] duration-200" />
                ))}
              </Bar>
              <Bar dataKey="overtime" name="Extra" stackId="hours" fill={EXTRA} radius={[5, 5, 0, 0]} maxBarSize={44} animationDuration={600} animationEasing="ease-out">
                {TEAM_WEEK_CHART.map((row, index) => (
                  <Cell key={row.day} fillOpacity={fadeFor(index)} className="transition-[fill-opacity] duration-200" />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <BarChart data={BY_PERSON} layout="vertical" margin={{ top: 4, right: 12, bottom: 0, left: 8 }} barCategoryGap={6} onMouseMove={(state) => setActive(typeof state?.activeTooltipIndex === 'number' ? state.activeTooltipIndex : null)} onMouseLeave={() => setActive(null)}>
              <CartesianGrid horizontal={false} stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis type="number" {...AXIS} domain={[0, 52]} ticks={[0, 10, 20, 30, 40, 46]} tickFormatter={(value: number) => `${value} h`} />
              <YAxis type="category" dataKey="name" {...AXIS} width={120} interval={0} />
              <ReferenceLine x={46} stroke="var(--red-stamp)" strokeDasharray="4 4" label={{ value: 'Límite 46 h', position: 'insideTopRight', fill: 'var(--red-stamp)', fontSize: 11 }} />
              <Tooltip cursor={{ fill: CURSOR, radius: 4 }} content={<ChartTooltip format={formatHours} showTotal />} />
              <Bar dataKey="ordinary" name="Ordinarias" stackId="hours" fill={BASE} animationDuration={600} animationEasing="ease-out">
                {BY_PERSON.map((row, index) => (
                  <Cell key={row.name} fillOpacity={fadeFor(index)} className="transition-[fill-opacity] duration-200" />
                ))}
              </Bar>
              <Bar dataKey="overtime" name="Extra" stackId="hours" fill={EXTRA} radius={[0, 4, 4, 0]} animationDuration={600} animationEasing="ease-out">
                {BY_PERSON.map((row, index) => (
                  <Cell key={row.name} fillOpacity={fadeFor(index)} className="transition-[fill-opacity] duration-200" />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {view === 'day' ? 'Pasa el cursor por un día para ver sus horas exactas.' : 'La línea punteada marca el límite semanal de 2027: 46 horas ordinarias.'}
      </p>
    </div>
  );
};
