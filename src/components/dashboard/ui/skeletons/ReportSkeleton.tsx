import { Skeleton } from '../shadcn/skeleton';

// Esqueleto de Reportes: filtros arriba y el documento de la vista previa.
export const ReportSkeleton = () => (
  <div className="space-y-4" role="status" aria-label="Cargando el reporte">
    <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
      <Skeleton className="h-4 w-48" />
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-9 w-full" />
          </div>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-16 w-full" />
        ))}
      </div>
    </div>
    <div className="space-y-5 rounded-xl border bg-card p-6 shadow-sm">
      <div className="flex justify-between">
        <Skeleton className="h-5 w-64" />
        <Skeleton className="h-5 w-32" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-9 w-full" />
        ))}
      </div>
      <div className="space-y-2">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="h-8 w-full" />
        ))}
      </div>
    </div>
  </div>
);
