import { ADMIN_SETTINGS_NAV } from '@/components/dashboard/admin/adminSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { AppearanceForm } from '@/components/dashboard/settings/forms/AppearanceForm';

// /admin/mi-cuenta/apariencia
export const AdminAppearancePage = () => (
  <SettingsLayout title="Mi cuenta" description="Tu acceso al panel de administración." nav={ADMIN_SETTINGS_NAV}>
    <ContentSection title="Apariencia" description="Elige entre el tema claro, el oscuro o el de tu sistema.">
      <AppearanceForm />
    </ContentSection>
  </SettingsLayout>
);
