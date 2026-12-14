import { useState, type ReactNode } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';

type TOption = { value: string; title: string; detail?: string; icon?: ReactNode };

type TOptionCardsProps = {
  legend: string;
  name: string;
  options: TOption[];
  defaultValue?: string;
  columns?: 2 | 3;
};

const COLUMNS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' } as const;

// Opciones tipo tarjeta (tipo de persona, tipo de corrección, condición…). Solo estado de interfaz.
export const OptionCards = ({ legend, name, options, defaultValue, columns = 2 }: TOptionCardsProps) => {
  const [value, setValue] = useState(defaultValue ?? options[0]?.value);

  return (
    <fieldset>
      <legend className="mb-2.5 text-sm font-semibold text-ink lg:text-sm">{legend}</legend>
      <div className={`grid gap-2.5 ${COLUMNS[columns]}`}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label
              key={option.value}
              className={`relative flex cursor-pointer gap-2.5 rounded-lg border p-2.5 transition-colors ${selected ? 'border-ink bg-card ring-4 ring-ink/8' : 'border-border bg-paper hover:border-lead/50'}`}
            >
              <input type="radio" name={name} value={option.value} checked={selected} onChange={() => setValue(option.value)} className="sr-only" />
              {option.icon && <span className={`mt-0.5 ${selected ? 'text-ink' : 'text-lead'}`}>{option.icon}</span>}
              <span className="flex-1">
                <span className="block text-sm font-semibold text-ink lg:text-[0.9375rem]">{option.title}</span>
                {option.detail && <span className="block text-xs text-lead lg:text-[0.8125rem]">{option.detail}</span>}
              </span>
              <span className={`grid size-5 shrink-0 place-items-center rounded-full border ${selected ? 'border-ink bg-ink text-card' : 'border-border bg-card'}`}>
                {selected && <HiOutlineCheck className="size-3" strokeWidth={3} aria-hidden />}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};
