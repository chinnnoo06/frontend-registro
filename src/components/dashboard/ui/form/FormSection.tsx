import type { ReactNode } from 'react';
import { SectionLabel } from '../SectionLabel';

type TFormSectionProps = {
  legend: string;
  children: ReactNode;
  columns?: 1 | 2;
};

const COLUMNS = { 1: '', 2: 'sm:grid-cols-2' } as const;

// Grupo de campos con su encabezado (Datos personales, Horario…).
export const FormSection = ({ legend, children, columns = 2 }: TFormSectionProps) => (
  <fieldset className={`grid gap-5 ${COLUMNS[columns]}`}>
    <legend className="mb-5">
      <SectionLabel>{legend}</SectionLabel>
    </legend>
    {children}
  </fieldset>
);
