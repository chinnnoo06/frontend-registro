import type { TWorker } from '@/types/worker';
import { StatusBadge } from '../ui/StatusBadge';
import { CONDITION } from './workerLabels';

type TWorkerTagsProps = {
  worker: TWorker;
};

// Etiquetas de un trabajador: menor de edad, condición vigente, sin activar, de baja.
export const WorkerTags = ({ worker }: TWorkerTagsProps) => (
  <div className="flex flex-wrap gap-1">
    {worker.status === 'inactive' && <StatusBadge tone="muted">De baja</StatusBadge>}
    {worker.age < 18 && <StatusBadge tone="alert">Menor de edad</StatusBadge>}
    {worker.condition && <StatusBadge tone="alert">{CONDITION[worker.condition]}</StatusBadge>}
    {!worker.accountActivated && <StatusBadge tone="muted">Sin activar</StatusBadge>}
  </div>
);
