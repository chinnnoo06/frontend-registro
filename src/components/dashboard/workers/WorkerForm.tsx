import { HiOutlineEnvelope, HiOutlineHashtag, HiOutlinePhone, HiOutlineUser } from 'react-icons/hi2';
import type { TWorker } from '@/types/worker';
import { WEEK_DAYS } from '@/utils/data/catalogs';
import { FormSection } from '../ui/form/FormSection';
import { ImageField } from '../ui/form/ImageField';
import { OptionCards } from '../ui/form/OptionCards';
import { SelectField } from '../ui/form/SelectField';
import { TextField } from '../ui/form/TextField';

type TWorkerFormProps = {
  /** Sin trabajador = alta. En la edición no van la foto ni la condición (tienen su propio lugar). */
  worker?: TWorker;
  disabled?: boolean;
};

const ICON = 'size-4.5 lg:size-5';

// Formulario de alta y edición de un trabajador.
export const WorkerForm = ({ worker, disabled = false }: TWorkerFormProps) => {
  const isNew = !worker;

  return (
    <fieldset disabled={disabled} className="space-y-10">
      {isNew && <ImageField label="Foto" optional initials="?" help="JPG, PNG o WebP. Ayuda a reconocerlo en la lista." />}

      <FormSection legend="Datos personales">
        <TextField label="Nombre completo" className="sm:col-span-2" placeholder="Nombre y apellidos" defaultValue={worker?.name} />
        <TextField label="Fecha de nacimiento" type="date" defaultValue={worker ? '1985-08-22' : undefined} help="Si es menor de 18, te mostramos sus límites." />
        <TextField label="Teléfono" type="tel" placeholder="10 dígitos" defaultValue={worker?.phone} icon={<HiOutlinePhone className={ICON} />} />
        <TextField label="Correo" optional type="email" placeholder="nombre@correo.com" defaultValue={worker?.email} icon={<HiOutlineEnvelope className={ICON} />} className="sm:col-span-2" />
      </FormSection>

      <FormSection legend="Acceso y puesto">
        <TextField label="Usuario" placeholder="Ej. hector.arriaga" defaultValue={worker?.username} icon={<HiOutlineUser className={ICON} />} help="Con él entra a la app. Sin espacios ni acentos." />
        <TextField label="Número de empleado" placeholder="Ej. 0004" defaultValue={worker?.employeeNumber} icon={<HiOutlineHashtag className={ICON} />} />
        <TextField label="Puesto" placeholder="Ej. Operador de reparto" defaultValue={worker?.position} />
        <TextField label="Fecha de alta" type="date" defaultValue={worker ? '2019-03-15' : '2027-01-11'} />
      </FormSection>

      <FormSection legend="Horario y descanso">
        <TextField label="Hora de entrada" optional type="time" defaultValue={worker?.schedule?.start} />
        <TextField label="Hora de salida" optional type="time" defaultValue={worker?.schedule?.end} />
        <SelectField label="Día de descanso" options={WEEK_DAYS} placeholder="Elige el día" defaultValue={worker?.restDay} help="El horario es una referencia: el tipo de jornada se calcula cada día con sus marcas." className="sm:col-span-2" />
      </FormSection>

      {isNew && (
        <OptionCards
          legend="Condición (opcional)"
          name="condition"
          columns={3}
          options={[
            { value: 'none', title: 'Ninguna' },
            { value: 'pregnancy', title: 'Embarazo' },
            { value: 'lactation', title: 'Lactancia' },
          ]}
        />
      )}
    </fieldset>
  );
};
