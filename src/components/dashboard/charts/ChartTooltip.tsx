type TChartTooltipProps = {
  active?: boolean;
  label?: string | number;
  payload?: { name?: string | number; value?: number | string; color?: string; dataKey?: string | number }[];
  /** Cómo se escribe cada valor (p. ej. «7:35 h»). */
  format: (value: number) => string;
  /** Cómo se escribe el título (p. ej. «Semana del 4 al 10 ene»). */
  labelFormat?: (label: string | number | undefined) => string;
  /** Línea de total al pie. */
  showTotal?: boolean;
};

// Recuadro que aparece al pasar el cursor por una gráfica: el valor exacto de cada serie y su unidad.
export const ChartTooltip = ({ active, label, payload, format, labelFormat, showTotal = false }: TChartTooltipProps) => {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((sum, item) => sum + Number(item.value ?? 0), 0);

  return (
    <div className="min-w-40 animate-in rounded-lg border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md fade-in-0 zoom-in-95 duration-150 motion-reduce:animate-none">
      <p className="mb-1.5 font-medium">{labelFormat ? labelFormat(label) : label}</p>
      <ul className="space-y-1">
        {payload.map((item) => (
          <li key={String(item.dataKey)} className="flex items-center gap-2">
            <span className="size-2.5 rounded-[2px]" style={{ background: item.color }} aria-hidden />
            <span className="text-muted-foreground">{item.name}</span>
            <span className="cifra ms-auto font-medium">{format(Number(item.value ?? 0))}</span>
          </li>
        ))}
      </ul>
      {showTotal && (
        <p className="mt-1.5 flex justify-between border-t pt-1.5 font-medium">
          Total <span className="cifra">{format(total)}</span>
        </p>
      )}
    </div>
  );
};
