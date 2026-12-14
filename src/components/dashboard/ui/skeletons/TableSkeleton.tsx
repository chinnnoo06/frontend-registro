import { Skeleton } from '../shadcn/skeleton';

type TTableSkeletonProps = {
  rows?: number;
  columns?: number;
  /** Con barra de búsqueda y filtros arriba (como DataTable). */
  toolbar?: boolean;
};

// Esqueleto de una tabla con la misma forma que la real, para que no salte el contenido al llegar.
export const TableSkeleton = ({ rows = 8, columns = 5, toolbar = true }: TTableSkeletonProps) => (
  <div className="flex flex-col gap-4" role="status" aria-label="Cargando la tabla">
    {toolbar && (
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-full sm:w-[150px] lg:w-[250px]" />
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-24" />
        <Skeleton className="ms-auto hidden h-8 w-24 lg:block" />
      </div>
    )}
    <div className="overflow-hidden rounded-md border">
      <div className="flex h-10 items-center gap-6 border-b px-4">
        {Array.from({ length: columns }, (_, index) => (
          <Skeleton key={index} className="h-3.5 flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex h-14 items-center gap-6 border-b px-4 last:border-0">
          <div className="flex flex-1 items-center gap-3">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          {Array.from({ length: columns - 1 }, (_, column) => (
            <Skeleton key={column} className="h-3.5 flex-1" />
          ))}
        </div>
      ))}
    </div>
    <span className="sr-only">Cargando…</span>
  </div>
);
