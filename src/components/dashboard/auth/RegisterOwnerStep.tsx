import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlinePhone, HiOutlineUserCircle } from 'react-icons/hi2';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ImageField } from '../ui/form/ImageField';
import { TextField } from '../ui/form/TextField';

const ICON = 'size-4.5 lg:size-5';

// Paso 2 del registro: datos del dueño.
export const RegisterOwnerStep = () => (
  <>
    <TextField label="Nombre completo" size="lg" icon={<HiOutlineUserCircle className={ICON} />} autoComplete="name" placeholder="Como aparece en tu identificación" />
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField label="Correo" size="lg" type="email" icon={<HiOutlineEnvelope className={ICON} />} autoComplete="email" placeholder="nombre@tuempresa.mx" help="Te mandamos un enlace para confirmarlo." />
      <TextField label="Teléfono" size="lg" type="tel" icon={<HiOutlinePhone className={ICON} />} autoComplete="tel" placeholder="10 dígitos, ej. 477 118 2045" />
    </div>
    <ImageField label="Tu foto" optional initials="LH" help="JPG, PNG o WebP." />
    <TextField label="Crea una contraseña" size="lg" type="password" icon={<HiOutlineLockClosed className={ICON} />} autoComplete="new-password" placeholder="De 8 a 72 caracteres" minLength={8} maxLength={72} help={PASSWORD_HELP} />
    <TextField label="Repite la contraseña" size="lg" type="password" icon={<HiOutlineLockClosed className={ICON} />} autoComplete="new-password" placeholder="Escríbela otra vez" error="Las contraseñas no coinciden." />
  </>
);
