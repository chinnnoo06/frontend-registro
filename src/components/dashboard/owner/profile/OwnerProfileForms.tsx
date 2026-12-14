import type { FormEvent } from 'react';
import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlinePhone, HiOutlineUserCircle } from 'react-icons/hi2';
import { OWNER } from '@/utils/data/company';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Card } from '../../ui/Card';
import { ImageField } from '../../ui/form/ImageField';
import { TextField } from '../../ui/form/TextField';
import { InfoList } from '../../ui/InfoList';
import { Notice } from '../../ui/Notice';

type TOwnerProfileFormsProps = {
  /** Correo pendiente de confirmar (si lo hay). */
  pendingEmail?: string;
};

const ICON = 'size-4.5 lg:size-5';
const LOCK = <HiOutlineLockClosed className={ICON} />;

// Mi perfil: datos, cambiar correo y cambiar contraseña.
export const OwnerProfileForms = ({ pendingEmail }: TOwnerProfileFormsProps) => {
  const preventSubmit = (event: FormEvent) => event.preventDefault();

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
      <form noValidate onSubmit={preventSubmit} className="lg:col-span-2">
        <Card title="Tus datos" footer={<div className="flex justify-end"><ActionButton type="submit">Guardar cambios</ActionButton></div>}>
          <div className="space-y-5">
            <ImageField label="Foto" initials={OWNER.initials} canRemove help="JPG, PNG o WebP." />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Nombre completo" defaultValue={OWNER.name} icon={<HiOutlineUserCircle className={ICON} />} />
              <TextField label="Teléfono" type="tel" defaultValue={OWNER.phone} icon={<HiOutlinePhone className={ICON} />} />
            </div>
          </div>
        </Card>
      </form>

      <form noValidate onSubmit={preventSubmit}>
        <Card title="Cambiar correo" description="Te mandamos un enlace al correo nuevo para confirmarlo." footer={<div className="flex justify-end"><ActionButton type="submit">Enviar enlace</ActionButton></div>}>
          <div className="space-y-5">
            <InfoList layout="stacked" items={[{ label: 'Correo actual', value: OWNER.email }]} />
            {pendingEmail && <Notice title={`Pendiente de confirmar: ${pendingEmail}`}>Abre el enlace que te mandamos a ese correo.</Notice>}
            <TextField label="Correo nuevo" type="email" placeholder="nombre@tuempresa.mx" icon={<HiOutlineEnvelope className={ICON} />} />
            <TextField label="Tu contraseña actual" type="password" autoComplete="current-password" placeholder="Para confirmar que eres tú" icon={LOCK} />
          </div>
        </Card>
      </form>

      <form noValidate onSubmit={preventSubmit}>
        <Card title="Cambiar contraseña" footer={<div className="flex justify-end"><ActionButton type="submit">Cambiar contraseña</ActionButton></div>}>
          <div className="space-y-5">
            <TextField label="Contraseña actual" type="password" autoComplete="current-password" placeholder="Escribe tu contraseña" icon={LOCK} />
            <TextField label="Contraseña nueva" type="password" autoComplete="new-password" placeholder="De 8 a 72 caracteres" minLength={8} maxLength={72} help={PASSWORD_HELP} icon={LOCK} />
            <TextField label="Repítela" type="password" autoComplete="new-password" placeholder="Escríbela otra vez" icon={LOCK} />
          </div>
        </Card>
      </form>
    </div>
  );
};
