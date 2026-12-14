import { useState, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TOption = { value: string; title: string; detail?: string; icon?: ReactNode };

type TOptionCardsProps = {
  legend: string;
  name: string;
  options: TOption[];
  defaultValue?: string;
  columns?: 2 | 3;
  onValueChange?: (value: string) => void;
};

const COLUMNS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' } as const;

// Opciones tipo tarjeta (tipo de persona, tipo de corrección, condición…). Solo estado de interfaz.
export const OptionCards = ({ legend, name, options, defaultValue, columns = 2, onValueChange }: TOptionCardsProps) => {
  const [value, setValue] = useState(defaultValue ?? options[0]?.value);

  return (
    <fieldset>
      <legend className="mb-2 text-sm leading-none font-medium">{legend}</legend>
      <div className={cn('grid gap-3', COLUMNS[columns])}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label
              key={option.value}
              className={cn('relative flex cursor-pointer gap-3 rounded-md border p-3 shadow-xs transition-colors', selected ? 'border-primary bg-primary/5' : 'hover:bg-accent')}
            >
              <input type="radio" name={name} value={option.value} checked={selected} onChange={() => {
                  setValue(option.value);
                  onValueChange?.(option.value);
                }} className="sr-only" />
              {option.icon && <span className={cn('mt-0.5', selected ? 'text-primary' : 'text-muted-foreground')}>{option.icon}</span>}
              <span className="flex-1">
                <span className="block text-sm font-medium">{option.title}</span>
                {option.detail && <span className="block text-sm text-muted-foreground">{option.detail}</span>}
              </span>
              <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border shadow-xs', selected ? 'border-primary' : 'border-input')}>
                {selected && <span className="size-2 rounded-full bg-primary" />}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};
