import type { ReactNode } from 'react';
import { SectionTitle } from '../ui/SectionTitle';

type TAuthHeadingProps = {
  title: string;
  children?: ReactNode;
  /** Algo arriba del título (enlace de regreso, estado, empresa que invita). */
  before?: ReactNode;
};

// Encabezado de cada formulario de acceso.
export const AuthHeading = ({ title, children, before }: TAuthHeadingProps) => (
  <div className="mb-10">
    {before}
    <SectionTitle size="hero">{title}</SectionTitle>
    {children && <p className="mt-2.5 text-sm leading-relaxed text-lead lg:text-base">{children}</p>}
  </div>
);
