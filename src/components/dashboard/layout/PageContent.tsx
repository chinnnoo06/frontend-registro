import type { ReactNode } from 'react';

type TPageContentProps = {
  children: ReactNode;
  className?: string;
};

// Contenedor del cuerpo de cada página del dueño y del admin.
export const PageContent = ({ children, className = '' }: TPageContentProps) => (
  <div className={`space-y-5 px-5 py-5 lg:space-y-10 lg:px-10 lg:pt-10 lg:pb-15 ${className}`}>{children}</div>
);
