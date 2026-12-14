import { Link } from 'react-router';
import { HiOutlineEnvelope, HiOutlineLockClosed } from 'react-icons/hi2';
import { ActionButton } from '../ui/buttons/ActionButton';
import { TextField } from '../ui/form/TextField';

// Login del administrador: correo y contraseña. Sin enlace visible desde la landing.
export const AdminLoginForm = () => (
  <form className="space-y-5" noValidate onSubmit={(event) => event.preventDefault()}>
    <TextField label="Correo" size="lg" type="email" autoComplete="username" placeholder="admin@jormenda.com" icon={<HiOutlineEnvelope className="size-4.5 lg:size-5" />} />
    <TextField
      label="Contraseña"
      size="lg"
      type="password"
      autoComplete="current-password"
      placeholder="Escribe tu contraseña"
      icon={<HiOutlineLockClosed className="size-4.5 lg:size-5" />}
      labelExtra={
        <Link to="/admin/olvide-mi-contrasena" className="text-sm font-semibold text-red-stamp underline-offset-4 hover:underline lg:text-sm">
          ¿La olvidaste?
        </Link>
      }
    />
    <ActionButton type="submit" size="lg" width="full">Iniciar sesión</ActionButton>
  </form>
);
