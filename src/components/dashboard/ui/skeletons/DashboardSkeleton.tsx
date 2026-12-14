import { Skeleton } from '../shadcn/skeleton';
import { TableSkeleton } from './TableSkeleton';

// Esqueleto del inicio: cuatro tarjetas, gráfica con lista al lado y tabla.
export const DashboardSkeleton = () => (
  <div className="space-y-4" role="status" aria-label="Cargando el inicio">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="space-y-3 rounded-xl border bg-card px-6 py-5 shadow-sm">
          <div className="flex justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="size-4" />
          </div>
          <Skeleton className="h-7 w-12" />
          <Skeleton className="h-3 w-28" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
      <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm lg:col-span-4">
        <Skeleton className="h-4 w-56" />
        <div className="flex h-[300px] items-end gap-4">
          {[70, 82, 76, 88, 66, 34, 8].map((height, index) => (
            <Skeleton key={index} className="flex-1 rounded-b-none" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
      <div className="space-y-6 rounded-xl border bg-card p-6 shadow-sm lg:col-span-3">
        <Skeleton className="h-4 w-40" />
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex items-center gap-4">
            <Skeleton className="size-9 rounded-full" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3.5 w-1/2" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
    <TableSkeleton rows={5} toolbar={false} />
  </div>
);
