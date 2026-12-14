import { Link } from 'react-router';
import type { TWorker } from '@/types/worker';
import { Card } from '../../ui/Card';
import { ImageField } from '../../ui/form/ImageField';
import { StatusBadge } from '../../ui/StatusBadge';
import { CONDITION } from '../../workers/workerLabels';

type TWorkerStatusCardProps = {
  worker: TWorker;
  readOnly: boolean;
};

// Foto, cuenta, menor de edad y condición vigente.
export const WorkerStatusCard = ({ worker, readOnly }: TWorkerStatusCardProps) => (
  <Card title="Cuenta y condición">
    <div className="space-y-5">
      <ImageField label="Foto" initials={worker.initials} help="JPG, PNG o WebP." canRemove disabled={readOnly} />
      <div className="space-y-2.5 border-t border-border pt-5 text-sm lg:text-sm">
        <p className="flex items-center justify-between gap-2.5">
          <span className="text-lead">Cuenta</span>
          {worker.accountActivated ? <StatusBadge tone="active">Activada</StatusBadge> : <StatusBadge tone="muted">Sin activar</StatusBadge>}
        </p>
        <p className="flex items-center justify-between gap-2.5">
          <span className="text-lead">Estado</span>
          {worker.status === 'active' ? <StatusBadge tone="active">Activo</StatusBadge> : <StatusBadge tone="muted">De baja</StatusBadge>}
        </p>
        <p className="flex items-center justify-between gap-2.5">
          <span className="text-lead">Menor de edad</span>
          <span className="font-semibold text-ink">{worker.age < 18 ? `Sí, ${worker.age} años` : 'No'}</span>
        </p>
        <p className="flex items-center justify-between gap-2.5">
          <span className="text-lead">Condición vigente</span>
          {worker.condition ? <StatusBadge tone="alert">{CONDITION[worker.condition]}</StatusBadge> : <span className="font-semibold text-ink">Ninguna</span>}
        </p>
      </div>
      <Link to={`/empresa/trabajadores/${worker.id}/condiciones`} className="inline-block text-sm font-semibold text-ink underline underline-offset-4 lg:text-sm">
        Ver embarazo y lactancia
      </Link>
    </div>
  </Card>
);
