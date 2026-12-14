import type { TWorker } from '@/types/worker';
import { Card } from '../../ui/Card';
import { InfoList } from '../../ui/InfoList';

type TWorkerDataCardProps = {
  worker: TWorker;
};

// Datos del trabajador en el detalle.
export const WorkerDataCard = ({ worker }: TWorkerDataCardProps) => (
  <Card title="Datos">
    <InfoList
      items={[
        { label: 'Usuario', value: worker.username },
        { label: 'Número de empleado', value: worker.employeeNumber },
        { label: 'Puesto', value: worker.position },
        { label: 'Teléfono', value: worker.phone },
        { label: 'Correo', value: worker.email ?? '—' },
        { label: 'Fecha de nacimiento', value: `${worker.birthDate} · ${worker.age} años${worker.age < 18 ? ' (menor de edad)' : ''}` },
        { label: 'Horario', value: worker.schedule ? `${worker.schedule.start} a ${worker.schedule.end}` : 'Sin horario fijo' },
        { label: 'Día de descanso', value: worker.restDay },
        { label: 'Fecha de alta', value: worker.startDate },
        ...(worker.endDate ? [{ label: 'Fecha de baja', value: worker.endDate }] : []),
      ]}
    />
  </Card>
);
