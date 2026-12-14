import { useFakeSubmit } from '@/hooks/useFakeSubmit';
import { COMPANY } from '@/utils/data/company';
import { INDUSTRIES, MEXICAN_STATES, TIME_ZONES } from '@/utils/data/catalogs';
import { ContentSection } from '../../settings/ContentSection';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { ImageField } from '../../ui/form/ImageField';
import { SelectField } from '../../ui/form/SelectField';
import { TextField } from '../../ui/form/TextField';

type TCompanyFormProps = {
  readOnly: boolean;
};

// Datos editables de la empresa y su logo.
export const CompanyForm = ({ readOnly }: TCompanyFormProps) => {
  const { pending, onSubmit } = useFakeSubmit('Guardamos los datos de tu empresa');

  return (
    <ContentSection title="Datos de tu empresa" description="Aparecen en los registros, el corte semanal y la app de tu gente.">
      <form noValidate onSubmit={onSubmit}>
        <fieldset disabled={readOnly} className="space-y-8">
          <ImageField label="Logo" initials={COMPANY.initials} shape="square" canRemove optional help="JPG, PNG o WebP. Sin logo mostramos las iniciales." disabled={readOnly} />
          <TextField label="Nombre comercial" autoComplete="organization" defaultValue={COMPANY.tradeName} help="Como te conoce tu gente. La razón social no cambia aquí." />
          <SelectField label="Giro" options={INDUSTRIES} defaultValue={COMPANY.industry} help="Activa los avisos propios de tu giro (p. ej. horas de manejo en transporte)." />
          <TextField label="Domicilio" autoComplete="street-address" maxLength={250} defaultValue={COMPANY.address} help="Calle, número, colonia, código postal y ciudad." />
          <SelectField label="Estado" options={MEXICAN_STATES} defaultValue={COMPANY.state} />
          <SelectField label="Zona horaria" options={TIME_ZONES} defaultValue={COMPANY.timeZone} help="Con ella se registran las horas de cada marca." />
          <SubmitButton pending={pending} disabled={readOnly}>Guardar cambios</SubmitButton>
        </fieldset>
      </form>
    </ContentSection>
  );
};
