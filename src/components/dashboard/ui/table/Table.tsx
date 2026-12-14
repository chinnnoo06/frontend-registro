import type { ReactNode } from 'react';

type TTableProps = {
  children: ReactNode;
  className?: string;
};

// Tabla con el estilo de la marca: cifras tabulares, líneas de 1 px y scroll horizontal en pantallas chicas.
export const Table = ({ children, className = '' }: TTableProps) => (
  <div className="overflow-x-auto border-t border-border">
    <table className={`w-full text-sm tabular-nums lg:text-sm ${className}`}>{children}</table>
  </div>
);
