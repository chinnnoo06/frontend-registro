import { HiOutlineBuildingOffice2, HiOutlineIdentification, HiOutlineMapPin, HiOutlineUser } from 'react-icons/hi2';
import { MEXICAN_STATES } from '@/utils/data/catalogs';
import { ActionButton } from '../ui/buttons/ActionButton';
import { OptionCards } from '../ui/form/OptionCards';
import { SelectField } from '../ui/form/SelectField';
import { TextField } from '../ui/form/TextField';

const ICON = 'size-4.5';

// Corregir los datos que rechazamos y reenviar la empresa a revisión.
export const RejectedCompanyForm = () => (
  <form className="space-y-5" noValidate onSubmit={(event) => event.preventDefault()}>
    <OptionCards
      legend="Tipo de persona"
      name="personType"
      options={[
        { value: 'moral', title: 'Persona moral', detail: 'S.A., S. de R.L., etc.', icon: <HiOutlineBuildingOffice2 className="size-5" /> },
        { value: 'fisica', title: 'Persona física', detail: 'Con actividad empresarial', icon: <HiOutlineUser className="size-5" /> },
      ]}
    />
    <TextField label="Razón social" size="lg" autoComplete="organization" defaultValue="Ferretería El Clavo de Puebla, S.A. de C.V." icon={<HiOutlineBuildingOffice2 className={ICON} />} />
    <TextField label="RFC" size="lg" autoComplete="off" spellCheck={false} defaultValue="FCP120101XX0" mask="rfc12" icon={<HiOutlineIdentification className={ICON} />} error="Revisa este dato: no coincide con la razón social." />
    <TextField label="Domicilio" size="lg" autoComplete="street-address" maxLength={250} defaultValue="5 de Mayo 210, Centro, 72000 Puebla, Pue." icon={<HiOutlineMapPin className={ICON} />} />
    <SelectField label="Estado" size="lg" options={MEXICAN_STATES} defaultValue="Puebla" />
    <ActionButton type="submit" size="lg" width="full">Reenviar a revisión</ActionButton>
  </form>
);
