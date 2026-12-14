import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { SubmitButton } from '@/components/dashboard/ui/buttons/SubmitButton';
import { TextField } from '@/components/dashboard/ui/form/TextField';
import { useFakeSubmit } from '@/hooks/useFakeSubmit';
import { ADMIN_USER } from '@/utils/data/admin';
import { PASSWORD_HELP } from '@/utils/data/catalogs';

// /admin/mi-cuenta — cambiar correo (pide la contraseña) y contraseña.
export const AdminAccountPage = () => {
  const email = useFakeSubmit('Te mandamos un enlace al correo nuevo', 'Ábrelo para confirmar el cambio.');
  const password = useFakeSubmit('Cambiamos tu contraseña');

  return (
    <SettingsLayout title="Mi cuenta" description="Tu acceso al panel de administración.">
      <ContentSection title="Correo" description="Te mandamos un enlace al correo nuevo para confirmarlo.">
        <form noValidate onSubmit={email.onSubmit} className="space-y-8">
          <TextField label="Correo actual" type="email" defaultValue={ADMIN_USER.email} readOnly />
          <TextField label="Correo nuevo" type="email" inputMode="email" autoComplete="email" placeholder="nombre@jormenda.com" />
          <TextField label="Tu contraseña actual" type="password" autoComplete="current-password" help="Para confirmar que eres tú." />
          <SubmitButton pending={email.pending} pendingLabel="Enviando…">Enviar enlace</SubmitButton>
        </form>
      </ContentSection>
      <ContentSection title="Contraseña" description="Cámbiala si crees que alguien más la conoce.">
        <form noValidate onSubmit={password.onSubmit} className="space-y-8">
          <TextField label="Contraseña actual" type="password" autoComplete="current-password" />
          <TextField label="Contraseña nueva" type="password" autoComplete="new-password" help={PASSWORD_HELP} />
          <TextField label="Repite la contraseña nueva" type="password" autoComplete="new-password" />
          <SubmitButton pending={password.pending} pendingLabel="Cambiando…">Cambiar contraseña</SubmitButton>
        </form>
      </ContentSection>
    </SettingsLayout>
  );
};
