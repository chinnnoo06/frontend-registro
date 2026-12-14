import { ADMIN_SETTINGS_NAV } from '@/components/dashboard/admin/adminSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { PasswordForm } from '@/components/dashboard/settings/forms/PasswordForm';

// /admin/mi-cuenta/contrasena
export const AdminPasswordPage = () => (
  <SettingsLayout title="Mi cuenta" description="Tu acceso al panel de administración." nav={ADMIN_SETTINGS_NAV}>
    <ContentSection title="Contraseña" description="Cámbiala si crees que alguien más la conoce.">
      <PasswordForm />
    </ContentSection>
  </SettingsLayout>
);
