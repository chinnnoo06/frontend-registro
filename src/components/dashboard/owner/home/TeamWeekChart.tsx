import { TEAM_WEEK_CHART } from '@/utils/data/weeklyCut';

const MAX = Math.max(...TEAM_WEEK_CHART.map((day) => day.ordinary + day.overtime));

// Horas de toda la plantilla por día: ordinarias en Tinta y extra en ámbar. Barras con CSS (sin librería de gráficas).
export const TeamWeekChart = () => (
  <div>
    <div className="mb-5 flex flex-wrap gap-5 text-sm text-lead lg:text-sm">
      <span className="flex items-center gap-2.5"><span className="size-2.5 rounded-sm bg-ink" /> Ordinarias</span>
      <span className="flex items-center gap-2.5"><span className="size-2.5 rounded-sm bg-alert" /> Extra</span>
    </div>
    <div className="flex h-56 items-end gap-2.5 border-b border-border sm:gap-5" role="img" aria-label="Horas de la plantilla por día de la semana">
      {TEAM_WEEK_CHART.map((day) => (
        <div key={day.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <span className="text-xs text-lead tabular-nums lg:text-xs">{day.ordinary + day.overtime || ''}</span>
          <div className="flex w-full max-w-10 flex-col overflow-hidden rounded-t-md" style={{ height: `${((day.ordinary + day.overtime) / MAX) * 85}%` }}>
            <span className="bg-alert" style={{ flexGrow: day.overtime }} />
            <span className="bg-ink" style={{ flexGrow: day.ordinary }} />
          </div>
        </div>
      ))}
    </div>
    <div className="mt-2.5 flex gap-2.5 sm:gap-5">
      {TEAM_WEEK_CHART.map((day) => (
        <span key={day.day} className="flex-1 text-center text-xs text-lead lg:text-xs">{day.day}</span>
      ))}
    </div>
  </div>
);
