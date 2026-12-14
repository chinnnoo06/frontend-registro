import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { AppearanceForm } from '@/components/dashboard/settings/forms/AppearanceForm';

// /empresa/perfil/apariencia
export const OwnerAppearancePage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <ContentSection title="Apariencia" description="Elige entre el tema claro, el oscuro o el de tu sistema.">
      <AppearanceForm />
    </ContentSection>
  </SettingsLayout>
);
