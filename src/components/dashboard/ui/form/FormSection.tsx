import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TFormSectionProps = {
  legend: string;
  children: ReactNode;
  columns?: 1 | 2;
  description?: string;
};

const COLUMNS = { 1: '', 2: 'sm:grid-cols-2' } as const;

// Grupo de campos con su encabezado (Datos personales, Horario…), como las secciones de Ajustes de la referencia.
export const FormSection = ({ legend, description, children, columns = 2 }: TFormSectionProps) => (
  <fieldset className={cn('grid gap-x-4 gap-y-6', COLUMNS[columns])}>
    <legend className="mb-4">
      <span className="text-base font-medium">{legend}</span>
      {description && <span className="mt-1 block text-sm text-muted-foreground">{description}</span>}
    </legend>
    {children}
  </fieldset>
);
