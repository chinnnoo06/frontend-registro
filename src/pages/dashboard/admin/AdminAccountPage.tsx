import { HiOutlineEnvelope, HiOutlineLockClosed } from 'react-icons/hi2';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { TextField } from '@/components/dashboard/ui/form/TextField';
import { InfoList } from '@/components/dashboard/ui/InfoList';
import { ADMIN_USER } from '@/utils/data/admin';
import { PASSWORD_HELP } from '@/utils/data/catalogs';

const ICON = 'size-4.5 lg:size-5';

// /admin/mi-cuenta — cambiar correo (pide la contraseña) y contraseña.
export const AdminAccountPage = () => (
  <>
    <PageHeader title="Mi cuenta" />
    <PageContent className="grid gap-5 space-y-0! lg:grid-cols-2 lg:gap-10">
      <form noValidate onSubmit={(event) => event.preventDefault()}>
        <Card title="Cambiar correo" footer={<div className="flex justify-end"><ActionButton type="submit">Enviar enlace</ActionButton></div>}>
          <div className="space-y-5">
            <InfoList layout="stacked" items={[{ label: 'Correo actual', value: ADMIN_USER.email }]} />
            <TextField label="Correo nuevo" type="email" placeholder="nombre@jormenda.com" icon={<HiOutlineEnvelope className={ICON} />} />
            <TextField label="Tu contraseña actual" type="password" autoComplete="current-password" icon={<HiOutlineLockClosed className={ICON} />} />
          </div>
        </Card>
      </form>
      <form noValidate onSubmit={(event) => event.preventDefault()}>
        <Card title="Cambiar contraseña" footer={<div className="flex justify-end"><ActionButton type="submit">Cambiar contraseña</ActionButton></div>}>
          <div className="space-y-5">
            <TextField label="Contraseña actual" type="password" autoComplete="current-password" icon={<HiOutlineLockClosed className={ICON} />} />
            <TextField label="Contraseña nueva" type="password" autoComplete="new-password" placeholder="De 8 a 72 caracteres" help={PASSWORD_HELP} icon={<HiOutlineLockClosed className={ICON} />} />
            <TextField label="Repítela" type="password" autoComplete="new-password" icon={<HiOutlineLockClosed className={ICON} />} />
          </div>
        </Card>
      </form>
    </PageContent>
  </>
);
