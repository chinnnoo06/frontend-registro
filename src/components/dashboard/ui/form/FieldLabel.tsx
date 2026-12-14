import type { ReactNode } from 'react';

type TFieldLabelProps = {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
  /** Algo a la derecha de la etiqueta (p. ej. «¿La olvidaste?»). */
  extra?: ReactNode;
};

// Etiqueta de campo con el acabado del Label de shadcn/ui.
export const FieldLabel = ({ htmlFor, children, optional = false, extra }: TFieldLabelProps) => (
  <div className="mb-2 flex items-center justify-between gap-2">
    <label htmlFor={htmlFor} className="text-sm leading-none font-medium select-none">
      {children}
      {optional && <span className="ms-1 font-normal text-muted-foreground">(opcional)</span>}
    </label>
    {extra}
  </div>
);
