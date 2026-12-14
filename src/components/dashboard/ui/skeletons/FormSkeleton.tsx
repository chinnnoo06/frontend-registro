import { Skeleton } from '../shadcn/skeleton';

type TFormSkeletonProps = {
  /** Número de campos. */
  fields?: number;
};

// Esqueleto de un formulario de ajustes: título de sección, campos (etiqueta + input) y botón.
export const FormSkeleton = ({ fields = 4 }: TFormSkeletonProps) => (
  <div className="w-full space-y-6 lg:max-w-xl" role="status" aria-label="Cargando el formulario">
    <div className="space-y-2">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-4 w-64" />
    </div>
    <Skeleton className="h-px w-full" />
    {Array.from({ length: fields }, (_, index) => (
      <div key={index} className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-full" />
      </div>
    ))}
    <Skeleton className="h-9 w-36" />
  </div>
);
