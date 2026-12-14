import '@tanstack/react-table';

// Datos extra de cada columna de las tablas del panel.
declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    /** Nombre de la columna en el menú «Columnas». */
    title?: string;
    className?: string;
    tdClassName?: string;
    thClassName?: string;
  }
}
