import type { TCompanyAction } from '@/types/company';
import { PLANS } from '@/utils/data/catalogs';
import { ActionButton } from '../ui/buttons/ActionButton';
import { OptionCards } from '../ui/form/OptionCards';
import { SelectField } from '../ui/form/SelectField';
import { TextAreaField } from '../ui/form/TextAreaField';
import { TextField } from '../ui/form/TextField';
import { Modal } from '../ui/Modal';

type TCompanyActionModalProps = {
  action: TCompanyAction | null;
  onClose: () => void;
};

const CONTENT: Record<TCompanyAction, { title: string; description?: string; confirm: string; danger?: boolean }> = {
  approve: { title: 'Aprobar la empresa', description: 'Elige el plan y los meses del primer periodo. Las fechas y el monto se calculan solos.', confirm: 'Aprobar' },
  reject: { title: 'Rechazar la empresa', description: 'El dueño ve el motivo y puede corregir y reenviar.', confirm: 'Rechazar', danger: true },
  suspend: { title: 'Suspender la empresa', description: 'Nadie de la empresa podrá usar Jormenda. Los registros se conservan.', confirm: 'Suspender', danger: true },
  reactivate: { title: 'Reactivar la empresa', description: 'El dueño y su gente vuelven a entrar de inmediato.', confirm: 'Reactivar' },
  rename: { title: 'Cambiar la razón social', confirm: 'Guardar cambio' },
  period: { title: 'Registrar periodo', description: 'Las fechas y el monto se calculan solos a partir del plan y los meses.', confirm: 'Registrar periodo' },
  void: { title: 'Anular el último periodo', description: 'El periodo queda marcado como anulado; no se borra.', confirm: 'Anular periodo', danger: true },
  note: { title: 'Editar la nota del periodo', confirm: 'Guardar nota' },
};

const PLAN_OPTIONS = PLANS.map((plan) => `${plan.name} · hasta ${plan.workers} · ${plan.price} al mes`);
const MONTHS = Array.from({ length: 36 }, (_, index) => `${index + 1} ${index ? 'meses' : 'mes'}`);

// Todas las acciones del detalle de una empresa, en un modal.
export const CompanyActionModal = ({ action, onClose }: TCompanyActionModalProps) => {
  if (!action) return null;
  const { title, description, confirm, danger } = CONTENT[action];

  return (
    <Modal
      open
      onClose={onClose}
      title={title}
      description={description}
      footer={
        <>
          <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
          <ActionButton variant={danger ? 'secondary' : 'primary'} onClick={onClose}>{confirm}</ActionButton>
        </>
      }
    >
      <div className="space-y-5">
        {action === 'period' && (
          <OptionCards legend="Tipo" name="periodKind" options={[{ value: 'renewal', title: 'Renovación' }, { value: 'change', title: 'Cambio de plan' }]} />
        )}
        {(action === 'approve' || action === 'period') && (
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField label="Plan" options={PLAN_OPTIONS} defaultValue={PLAN_OPTIONS[1]} />
            <SelectField label="Meses" options={MONTHS} defaultValue={MONTHS[0]} help="De 1 a 36." />
          </div>
        )}
        {action === 'rename' && <TextField label="Razón social nueva" defaultValue="Transportes Hernández del Bajío, S.A. de C.V." />}
        {action === 'note' && <TextAreaField label="Nota" defaultValue="Pasó de 10 a 14 trabajadores." />}
        {(action === 'reject' || action === 'suspend' || action === 'rename' || action === 'void') && (
          <TextAreaField label="Motivo" placeholder="Queda en la bitácora de la empresa." help="Obligatorio." />
        )}
        {(action === 'approve' || action === 'period') && <TextAreaField label="Nota" optional placeholder="Ej. Pagó por transferencia." />}
      </div>
    </Modal>
  );
};
