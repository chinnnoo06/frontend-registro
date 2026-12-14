import { ADMIN_SETTINGS_NAV } from '@/components/dashboard/admin/adminSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { EmailForm } from '@/components/dashboard/settings/forms/EmailForm';
import { ProfileForm } from '@/components/dashboard/settings/forms/ProfileForm';
import { ADMIN_USER } from '@/utils/data/admin';

// /admin/mi-cuenta
export const AdminAccountPage = () => (
  <SettingsLayout title="Mi cuenta" description="Tu acceso al panel de administración." nav={ADMIN_SETTINGS_NAV}>
    <ContentSection title="Cuenta" description="Tu nombre y el correo con el que entras al panel.">
      <div className="space-y-12">
        <ProfileForm name={ADMIN_USER.name} phone="" initials={ADMIN_USER.initials} hidePhone />
        <EmailForm currentEmail={ADMIN_USER.email} />
      </div>
    </ContentSection>
  </SettingsLayout>
);
