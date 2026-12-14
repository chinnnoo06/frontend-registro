import { cn } from '@/utils/cn';

type TSegmentedOption<T extends string> = { value: T; label: string; count?: number };

type TSegmentedControlProps<T extends string> = {
  value: T;
  options: TSegmentedOption<T>[];
  onChange: (value: T) => void;
  label: string;
};

// Filtro tipo pestaña con el acabado de los Tabs de shadcn/ui (Activos / De baja / Todos…).
export const SegmentedControl = <T extends string>({ value, options, onChange, label }: TSegmentedControlProps<T>) => (
  <div role="tablist" aria-label={label} className="inline-flex h-9 max-w-full items-center overflow-x-auto rounded-lg bg-muted p-[3px] text-muted-foreground">
    {options.map((option) => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(option.value)}
          className={cn(
            'inline-flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-transparent px-2.5 text-sm font-medium whitespace-nowrap transition-colors',
            selected ? 'bg-background text-foreground shadow-sm dark:border-input dark:bg-input/30' : 'hover:text-foreground',
          )}
        >
          {option.label}
          {option.count !== undefined && <span className="cifra text-xs text-muted-foreground">{option.count}</span>}
        </button>
      );
    })}
  </div>
);
