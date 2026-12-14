import { CORRECTION_REASONS, PUNCH_TYPES } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { OptionCards } from '../../ui/form/OptionCards';
import { SelectField } from '../../ui/form/SelectField';
import { TextAreaField } from '../../ui/form/TextAreaField';
import { TextField } from '../../ui/form/TextField';
import { Notice } from '../../ui/Notice';

type TNewCorrectionFormProps = {
  onSubmit: () => void;
};

// Solicitar una corrección: cambiar hora, agregar marca o agregar jornada completa.
export const NewCorrectionForm = ({ onSubmit }: TNewCorrectionFormProps) => (
  <form
    className="space-y-5"
    noValidate
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    <Notice tone="neutral" title="Solo jornadas de los últimos 7 días" />
    <OptionCards
      legend="¿Qué necesitas?"
      name="kind"
      columns={3}
      options={[
        { value: 'change-time', title: 'Cambiar una hora' },
        { value: 'add-punch', title: 'Agregar una marca' },
        { value: 'add-workday', title: 'Agregar jornada completa' },
      ]}
    />
    <div className="grid grid-cols-2 gap-2.5">
      <TextField label="Día" type="date" size="lg" defaultValue="2027-01-08" min="2027-01-04" max="2027-01-11" />
      <SelectField label="Marca" size="lg" options={PUNCH_TYPES} defaultValue="Salida" />
    </div>
    <TextField label="Hora correcta" type="time" size="lg" defaultValue="14:00" />
    <SelectField label="Motivo" size="lg" options={CORRECTION_REASONS} placeholder="Elige el motivo" />
    <TextAreaField label="Nota" optional placeholder="Cuéntale a tu patrón qué pasó" />
    <ActionButton type="submit" size="xl" width="full">Enviar solicitud</ActionButton>
  </form>
);
