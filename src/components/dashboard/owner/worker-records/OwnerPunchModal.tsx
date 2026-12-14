import type { TOwnerPunchAction } from '@/types/punch';
import { CORRECTION_REASONS, PUNCH_TYPES } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { SelectField } from '../../ui/form/SelectField';
import { TextAreaField } from '../../ui/form/TextAreaField';
import { TextField } from '../../ui/form/TextField';
import { Modal } from '../../ui/Modal';

type TOwnerPunchModalProps = {
  action: TOwnerPunchAction | null;
  onClose: () => void;
};

const TITLE: Record<TOwnerPunchAction, string> = {
  'change-time': 'Corregir la hora de una marca',
  'add-punch': 'Agregar una marca que falta',
  'add-workday': 'Agregar una jornada completa',
  'confirm-exit': 'Confirmar la salida',
};

// Corrección del patrón: el trabajador recibe un aviso con la hora anterior y la nueva, y puede aceptarla o impugnarla.
export const OwnerPunchModal = ({ action, onClose }: TOwnerPunchModalProps) => (
  <Modal
    open={Boolean(action)}
    onClose={onClose}
    title={action ? TITLE[action] : ''}
    description={
      action === 'confirm-exit'
        ? 'Fue un cierre automático. Confirma la hora o corrígela. Las horas extra de esa jornada se calculan al confirmarla.'
        : 'El trabajador recibe un aviso con el cambio y puede aceptarlo o impugnarlo.'
    }
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton onClick={onClose}>{action === 'confirm-exit' ? 'Confirmar salida' : 'Guardar corrección'}</ActionButton>
      </>
    }
  >
    <div className="grid gap-5 sm:grid-cols-2">
      {action === 'add-workday' ? (
        <>
          <TextField label="Fecha" type="date" defaultValue="2027-01-10" className="sm:col-span-2" />
          <TextField label="Entrada" type="time" />
          <TextField label="Salida" type="time" />
        </>
      ) : (
        <>
          <TextField label="Fecha" type="date" defaultValue="2027-01-08" />
          <SelectField label="Marca" options={PUNCH_TYPES} defaultValue={action === 'confirm-exit' ? 'Salida' : undefined} placeholder="Elige la marca" />
          <TextField label={action === 'confirm-exit' ? 'Hora de salida' : 'Hora correcta'} type="time" defaultValue={action === 'confirm-exit' ? '15:00' : undefined} className="sm:col-span-2" />
        </>
      )}
      {action !== 'confirm-exit' && (
        <>
          <SelectField label="Motivo" options={CORRECTION_REASONS} placeholder="Elige el motivo" className="sm:col-span-2" />
          <TextAreaField label="Nota" optional placeholder="Ej. Lo confirmó por WhatsApp." className="sm:col-span-2" />
        </>
      )}
    </div>
  </Modal>
);
