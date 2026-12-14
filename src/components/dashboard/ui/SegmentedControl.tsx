type TSegmentedOption<T extends string> = { value: T; label: string; count?: number };

type TSegmentedControlProps<T extends string> = {
  value: T;
  options: TSegmentedOption<T>[];
  onChange: (value: T) => void;
  label: string;
};

// Botones de filtro tipo pestaña (Activos / De baja / Todos, Pendientes / Aprobadas…).
export const SegmentedControl = <T extends string>({ value, options, onChange, label }: TSegmentedControlProps<T>) => (
  <div role="tablist" aria-label={label} className="inline-flex max-w-full overflow-x-auto rounded-lg border border-border bg-card p-1">
    {options.map((option) => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(option.value)}
          className={`flex shrink-0 cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1 text-sm font-semibold whitespace-nowrap tabular-nums transition-colors lg:text-sm ${selected ? 'bg-bone text-ink' : 'text-lead hover:text-ink'}`}
        >
          {option.label}
          {option.count !== undefined && <span className="text-xs text-lead lg:text-xs">{option.count}</span>}
        </button>
      );
    })}
  </div>
);
