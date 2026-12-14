import { COMPANY } from '@/utils/data/company';
import type { TWorker } from '@/types/worker';
import { Avatar } from '../../ui/Avatar';
import { InfoList } from '../../ui/InfoList';

type TWorkerProfileCardProps = {
  worker: TWorker;
};

// Perfil del trabajador, solo lectura.
export const WorkerProfileCard = ({ worker }: TWorkerProfileCardProps) => (
  <section className="rounded-xl border border-border bg-card p-5">
    <div className="mb-5 flex items-center gap-5">
      <Avatar initials={worker.initials} size="xl" />
      <div>
        <p className="text-lg font-semibold text-ink lg:text-xl">{worker.name}</p>
        <p className="text-sm text-lead lg:text-sm">{worker.position}</p>
      </div>
    </div>
    <InfoList
      layout="stacked"
      items={[
        { label: 'Usuario', value: worker.username },
        { label: 'Número de empleado', value: worker.employeeNumber },
        { label: 'Teléfono', value: worker.phone },
        { label: 'Correo', value: worker.email ?? '—' },
        { label: 'Horario', value: worker.schedule ? `${worker.schedule.start} a ${worker.schedule.end}` : 'Sin horario fijo' },
        { label: 'Día de descanso', value: worker.restDay },
        { label: 'Fecha de alta', value: worker.startDate },
        { label: 'Empresa', value: COMPANY.tradeName },
      ]}
    />
  </section>
);
