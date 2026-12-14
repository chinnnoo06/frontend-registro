import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/utils/cn';

type TSearchInputProps = ComponentPropsWithRef<'input'> & {
  label: string;
};

// Campo de búsqueda de las barras de tabla (como «Filtrar…» en la referencia).
export const SearchInput = ({ label, className = '', ...props }: TSearchInputProps) => (
  <input
    type="search"
    aria-label={label}
    className={cn(
      'h-8 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:w-[150px] lg:w-[250px] dark:bg-input/30',
      className,
    )}
    {...props}
  />
);
