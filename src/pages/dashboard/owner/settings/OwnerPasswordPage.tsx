import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { PasswordForm } from '@/components/dashboard/settings/forms/PasswordForm';

// /empresa/perfil/contrasena
export const OwnerPasswordPage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <ContentSection title="Contraseña" description="Cámbiala si crees que alguien más la conoce.">
      <PasswordForm />
    </ContentSection>
  </SettingsLayout>
);
