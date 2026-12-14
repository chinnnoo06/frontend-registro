import type { ReactNode } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { cn } from '@/utils/cn';
import { maskPhone } from '@/utils/masks';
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
  /** Formatea el teléfono mientras se escribe («477 318 9902»). */
  mask?: 'phone';
};

// Campo en renglón «etiqueta | campo» como el diálogo «Add New User» de la referencia.
export const RowField = <T extends FieldValues>({ control, name, label, placeholder, type = 'text', inputMode, autoComplete = 'off', description, optional, options, disabled, mask }: TRowFieldProps<T>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className="grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1">
        <FormLabel className="col-span-2 flex-wrap justify-end gap-x-1 gap-y-0 text-end">
          {label}
          {optional && <span className="font-normal text-muted-foreground">(opcional)</span>}
        </FormLabel>
        {options ? (
          <Select onValueChange={field.onChange} value={field.value} disabled={disabled}>
            <FormControl>
              <SelectTrigger className="col-span-4 w-full">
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
            <Input type={type} inputMode={inputMode} placeholder={placeholder} autoComplete={autoComplete} disabled={disabled} className={cn('col-span-4', type === 'time' && 'block')} {...field} onChange={(event) => field.onChange(mask === 'phone' ? maskPhone(event.target.value) : event.target.value)} />
          </FormControl>
        )}
        {description && <FormDescription className="col-span-4 col-start-3">{description}</FormDescription>}
        <FormMessage className="col-span-4 col-start-3" />
      </FormItem>
    )}
  />
);
