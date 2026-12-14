import { HiOutlineBuildingStorefront, HiOutlineGlobeAmericas, HiOutlineMapPin, HiOutlineTruck } from 'react-icons/hi2';
import { COMPANY } from '@/utils/data/company';
import { INDUSTRIES, MEXICAN_STATES, TIME_ZONES } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Card } from '../../ui/Card';
import { ImageField } from '../../ui/form/ImageField';
import { SelectField } from '../../ui/form/SelectField';
import { TextField } from '../../ui/form/TextField';

type TCompanyFormProps = {
  readOnly: boolean;
};

const ICON = 'size-4.5 lg:size-5';

// Datos editables de la empresa y su logo.
export const CompanyForm = ({ readOnly }: TCompanyFormProps) => (
  <form noValidate onSubmit={(event) => event.preventDefault()}>
    <Card title="Datos de tu empresa" footer={<div className="flex justify-end"><ActionButton type="submit" disabled={readOnly}>Guardar cambios</ActionButton></div>}>
      <fieldset disabled={readOnly} className="space-y-5">
        <ImageField label="Logo" initials={COMPANY.initials} shape="square" canRemove help="JPG, PNG o WebP. Sin logo mostramos las iniciales." disabled={readOnly} />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Nombre comercial" defaultValue={COMPANY.tradeName} icon={<HiOutlineBuildingStorefront className={ICON} />} />
          <SelectField label="Giro" options={INDUSTRIES} defaultValue={COMPANY.industry} icon={<HiOutlineTruck className={ICON} />} />
          <TextField label="Domicilio" maxLength={250} defaultValue={COMPANY.address} icon={<HiOutlineMapPin className={ICON} />} className="sm:col-span-2" />
          <SelectField label="Estado" options={MEXICAN_STATES} defaultValue={COMPANY.state} />
          <SelectField label="Zona horaria" options={TIME_ZONES} defaultValue={COMPANY.timeZone} icon={<HiOutlineGlobeAmericas className={ICON} />} />
        </div>
      </fieldset>
    </Card>
  </form>
);
