import type { IconType } from 'react-icons';

type TRoleTabsProps<T extends string> = {
  value: T;
  options: { value: T; label: string; icon: IconType }[];
  onChange: (value: T) => void;
};

// Pestañas grandes del login («Soy dueño» / «Soy trabajador»).
export const RoleTabs = <T extends string>({ value, options, onChange }: TRoleTabsProps<T>) => (
  <div role="tablist" aria-label="Tipo de cuenta" className="mb-10 grid grid-cols-2 rounded-xl bg-bone p-1">
    {options.map(({ value: optionValue, label, icon: Icon }) => {
      const selected = optionValue === value;
      return (
        <button
          key={optionValue}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(optionValue)}
          className={`flex h-10 cursor-pointer items-center justify-center gap-2.5 rounded-lg text-sm font-semibold transition-colors lg:text-sm ${selected ? 'bg-card text-ink ring-1 ring-border' : 'text-lead hover:text-ink'}`}
        >
          <Icon className="size-4 lg:size-4.5" aria-hidden />
          {label}
        </button>
      );
    })}
  </div>
);
