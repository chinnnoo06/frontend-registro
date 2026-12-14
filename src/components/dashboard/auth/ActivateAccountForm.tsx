import { Link } from 'react-router';
import { HiOutlineLockClosed, HiOutlineUser } from 'react-icons/hi2';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ActionButton } from '../ui/buttons/ActionButton';
import { Checkbox } from '../ui/form/Checkbox';
import { TextField } from '../ui/form/TextField';
import { SignatureLine } from '../ui/SignatureLine';

const ICON = <HiOutlineLockClosed className="size-4.5 lg:size-5" />;

// El trabajador define su contraseña y acepta el aviso de privacidad.
export const ActivateAccountForm = () => (
  <form className="space-y-5" noValidate onSubmit={(event) => event.preventDefault()}>
    <TextField label="Tu usuario" size="lg" defaultValue="hector.arriaga" readOnly icon={<HiOutlineUser className="size-4.5 lg:size-5" />} help="Con él entras siempre. Te lo dio tu patrón." />
    <TextField label="Crea tu contraseña" size="lg" type="password" autoComplete="new-password" placeholder="De 8 a 72 caracteres" minLength={8} maxLength={72} icon={ICON} help={PASSWORD_HELP} />
    <TextField label="Repítela" size="lg" type="password" autoComplete="new-password" placeholder="Escríbela otra vez" icon={ICON} />
    <div className="space-y-2.5 rounded-xl border border-border bg-paper p-5">
      <Checkbox>
        Leí y acepto el <Link to="/aviso-de-privacidad" className="font-semibold text-ink underline underline-offset-2">aviso de privacidad</Link>.
      </Checkbox>
      <SignatureLine label="Firma del trabajador" className="pt-2.5" />
    </div>
    <ActionButton type="submit" size="lg" width="full">Activar mi cuenta</ActionButton>
  </form>
);
