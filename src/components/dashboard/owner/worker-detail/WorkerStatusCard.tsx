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
    <div className="space-y-4">
      <ImageField label="Foto" initials={worker.initials} help="JPG, PNG o WebP." canRemove disabled={readOnly} />
      <div className="space-y-2.5 border-t pt-4 text-sm">
        <p className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Cuenta</span>
          {worker.accountActivated ? <StatusBadge tone="active">Activada</StatusBadge> : <StatusBadge tone="muted">Sin activar</StatusBadge>}
        </p>
        <p className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Estado</span>
          {worker.status === 'active' ? <StatusBadge tone="active">Activo</StatusBadge> : <StatusBadge tone="muted">De baja</StatusBadge>}
        </p>
        <p className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Menor de edad</span>
          <span className="font-medium">{worker.age < 18 ? `Sí, ${worker.age} años` : 'No'}</span>
        </p>
        <p className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Condición vigente</span>
          {worker.condition ? <StatusBadge tone="alert">{CONDITION[worker.condition]}</StatusBadge> : <span className="font-medium">Ninguna</span>}
        </p>
      </div>
      <Link to={`/empresa/trabajadores/${worker.id}/condiciones`} className="inline-block text-sm font-medium underline underline-offset-4">
        Ver embarazo y lactancia
      </Link>
    </div>
  </Card>
);
