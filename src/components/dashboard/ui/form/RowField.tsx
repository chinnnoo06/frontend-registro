import type { ReactNode } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { cn } from '@/utils/cn';
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../shadcn/form';
import { Input } from '../shadcn/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../shadcn/select';

type TRowFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  type?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'numeric';
  autoComplete?: string;
  description?: ReactNode;
  optional?: boolean;
  /** Con opciones se muestra una lista (Select de shadcn/ui). */
  options?: readonly string[];
  disabled?: boolean;
};

// Campo en renglón «etiqueta | campo» como el diálogo «Add New User» de la referencia.
// En celular la etiqueta va arriba; desde sm, a la izquierda y alineada a la derecha.
export const RowField = <T extends FieldValues>({ control, name, label, placeholder, type = 'text', inputMode, autoComplete = 'off', description, optional, options, disabled }: TRowFieldProps<T>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className="grid grid-cols-1 items-center gap-x-4 gap-y-1.5 space-y-0 sm:grid-cols-6">
        <FormLabel className="sm:col-span-2 sm:justify-end sm:text-end">
          {label}
          {optional && <span className="font-normal text-muted-foreground">(opcional)</span>}
        </FormLabel>
        {options ? (
          <Select onValueChange={field.onChange} value={field.value} disabled={disabled}>
            <FormControl>
              <SelectTrigger className="w-full sm:col-span-4">
                <SelectValue placeholder={placeholder ?? 'Elige una opción'} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <FormControl>
            <Input type={type} inputMode={inputMode} placeholder={placeholder} autoComplete={autoComplete} disabled={disabled} className={cn('sm:col-span-4', type === 'time' && 'block')} {...field} />
          </FormControl>
        )}
        {description && <FormDescription className="sm:col-span-4 sm:col-start-3">{description}</FormDescription>}
        <FormMessage className="sm:col-span-4 sm:col-start-3" />
      </FormItem>
    )}
  />
);
