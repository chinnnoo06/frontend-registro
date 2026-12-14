import { HiOutlineBuildingOffice2, HiOutlineBuildingStorefront, HiOutlineGlobeAmericas, HiOutlineIdentification, HiOutlineMapPin, HiOutlineTruck, HiOutlineUser } from 'react-icons/hi2';
import { useState } from 'react';
import { INDUSTRIES, MEXICAN_STATES, TIME_ZONES, WEEK_DAYS } from '@/utils/data/catalogs';
import { ImageField } from '../ui/form/ImageField';
import { OptionCards } from '../ui/form/OptionCards';
import { SelectField } from '../ui/form/SelectField';
import { TextField } from '../ui/form/TextField';

const ICON = 'size-4.5';

// Paso 1 del registro: datos de la empresa.
export const RegisterCompanyStep = () => {
  const [personType, setPersonType] = useState('moral');

  return (
  <>
    <OptionCards
      legend="Tipo de persona"
      name="personType"
      onValueChange={setPersonType}
      options={[
        { value: 'moral', title: 'Persona moral', detail: 'S.A., S. de R.L., etc.', icon: <HiOutlineBuildingOffice2 className="size-5" /> },
        { value: 'fisica', title: 'Persona física', detail: 'Con actividad empresarial', icon: <HiOutlineUser className="size-5" /> },
      ]}
    />
    <TextField label="Razón social" size="lg" autoComplete="organization" icon={<HiOutlineBuildingOffice2 className={ICON} />} placeholder="Ej. Transportes del Bajío, S.A. de C.V." />
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField label="Nombre comercial" optional size="lg" autoComplete="off" icon={<HiOutlineBuildingStorefront className={ICON} />} placeholder="Como te conocen" />
      <TextField label="RFC" size="lg" autoComplete="off" spellCheck={false} icon={<HiOutlineIdentification className={ICON} />} mask={personType === 'moral' ? 'rfc12' : 'rfc13'} placeholder={personType === 'moral' ? '12 caracteres, ej. THB150312KQ8' : '13 caracteres, ej. PALR780214H52'} className="[&_input]:placeholder:normal-case" />
    </div>
    <SelectField label="Giro" size="lg" icon={<HiOutlineTruck className={ICON} />} placeholder="Elige el giro de tu negocio" options={INDUSTRIES} help="Con él te mostramos los avisos que aplican a tu tipo de negocio." />
    <TextField label="Domicilio" size="lg" autoComplete="street-address" icon={<HiOutlineMapPin className={ICON} />} maxLength={250} placeholder="Calle, número, colonia, código postal y municipio" help="Hasta 250 caracteres." />
    <div className="grid gap-5 sm:grid-cols-2">
      <SelectField label="Estado" size="lg" placeholder="Elige un estado" options={MEXICAN_STATES} />
      <SelectField label="Zona horaria" size="lg" icon={<HiOutlineGlobeAmericas className={ICON} />} options={TIME_ZONES} defaultValue={TIME_ZONES[0]} help="Se llena sola según el estado. Puedes cambiarla." />
    </div>
    <SelectField label="Día de inicio de semana" size="lg" options={WEEK_DAYS} defaultValue="Lunes" help="Con él se cuentan las horas de cada semana y el corte semanal." />
    <ImageField label="Logo de tu empresa" optional initials="TB" shape="square" help="JPG, PNG o WebP. Sin logo mostramos las iniciales." />
  </>
  );
};
