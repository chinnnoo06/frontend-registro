import type { ReactNode } from 'react';

type TFieldLabelProps = {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
  /** Algo a la derecha de la etiqueta (p. ej. «¿La olvidaste?»). */
  extra?: ReactNode;
};

export const FieldLabel = ({ htmlFor, children, optional = false, extra }: TFieldLabelProps) => (
  <div className="mb-2.5 flex items-center justify-between gap-2.5">
    <label htmlFor={htmlFor} className="text-sm font-semibold text-ink lg:text-sm">
      {children}
      {optional && <span className="ms-1 font-normal text-lead">(opcional)</span>}
    </label>
    {extra}
  </div>
);
