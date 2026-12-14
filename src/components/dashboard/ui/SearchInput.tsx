import type { ComponentPropsWithRef } from 'react';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';

type TSearchInputProps = ComponentPropsWithRef<'input'> & {
  label: string;
};

// Campo de búsqueda para barras de tabla.
export const SearchInput = ({ label, className = '', ...props }: TSearchInputProps) => (
  <label className={`flex h-10 w-full items-center gap-2.5 rounded-lg border border-border bg-card px-2.5 transition-colors focus-within:border-ink focus-within:ring-4 focus-within:ring-ink/8 sm:w-80 ${className}`}>
    <HiOutlineMagnifyingGlass className="size-4 shrink-0 text-lead lg:size-4.5" aria-hidden />
    <span className="sr-only">{label}</span>
    <input type="search" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-lead/70 lg:text-sm" {...props} />
  </label>
);
