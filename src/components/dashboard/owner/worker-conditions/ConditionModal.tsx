import type { TConditionAction } from '@/types/worker';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { OptionCards } from '../../ui/form/OptionCards';
import { TextAreaField } from '../../ui/form/TextAreaField';
import { TextField } from '../../ui/form/TextField';
import { Modal } from '../../ui/Modal';

type TConditionModalProps = {
  action: TConditionAction | null;
  onClose: () => void;
};

const TITLE: Record<TConditionAction, string> = {
  register: 'Registrar embarazo o lactancia',
  end: 'Terminar la condición vigente',
  edit: 'Corregir la condición vigente',
};

// Registrar, terminar (con fecha de fin) o corregir la condición vigente.
export const ConditionModal = ({ action, onClose }: TConditionModalProps) => (
  <Modal
    open={Boolean(action)}
    onClose={onClose}
    title={action ? TITLE[action] : ''}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton onClick={onClose}>Guardar</ActionButton>
      </>
    }
  >
    <div className="space-y-5">
      {action === 'end' ? (
        <TextField label="Fecha de fin" type="date" defaultValue="2027-01-11" />
      ) : (
        <>
          <OptionCards
            legend="Condición"
            name="condition"
            defaultValue={action === 'edit' ? 'lactation' : 'pregnancy'}
            options={[
              { value: 'pregnancy', title: 'Embarazo' },
              { value: 'lactation', title: 'Lactancia' },
            ]}
          />
          <TextField label="Fecha de inicio" type="date" defaultValue={action === 'edit' ? '2027-01-06' : undefined} />
          <TextAreaField label="Nota" optional placeholder="Ej. Regresó de incapacidad por maternidad." />
        </>
      )}
    </div>
  </Modal>
);
