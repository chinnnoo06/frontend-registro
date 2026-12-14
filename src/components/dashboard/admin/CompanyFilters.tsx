import type { TCompanyFilter } from '@/types/company';
import { SERVICE, VALIDATION } from './companyLabels';

type TCompanyFiltersProps = {
  value: TCompanyFilter;
  onChange: (filter: TCompanyFilter) => void;
};

const CHIP = 'h-8 cursor-pointer rounded-full border px-2.5 text-sm font-semibold transition-colors lg:text-sm';

// Dos filtros que no se combinan: por validación o por servicio. Elegir uno limpia el otro.
export const CompanyFilters = ({ value, onChange }: TCompanyFiltersProps) => {
  const groups = [
    { by: 'validation' as const, title: 'Validación', options: Object.entries(VALIDATION) },
    { by: 'service' as const, title: 'Servicio', options: Object.entries(SERVICE) },
  ];

  return (
    <div className="flex flex-col gap-2.5 lg:flex-row lg:gap-10">
      {groups.map((group) => (
        <div key={group.by} className="flex flex-wrap items-center gap-1" role="group" aria-label={`Filtrar por ${group.title.toLowerCase()}`}>
          <span className="me-1 text-xs font-semibold text-lead uppercase lg:text-xs">{group.title}</span>
          {group.options.map(([key, { label }]) => {
            const selected = value?.by === group.by && value.value === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange(selected ? null : ({ by: group.by, value: key } as TCompanyFilter))}
                className={`${CHIP} ${selected ? 'border-ink bg-ink text-card' : 'border-border bg-card text-ink hover:bg-paper'}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
