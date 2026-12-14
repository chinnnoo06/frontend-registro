import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { EmailForm } from '@/components/dashboard/settings/forms/EmailForm';
import { OWNER } from '@/utils/data/company';

// /empresa/perfil/cuenta
export const OwnerAccountPage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <ContentSection title="Cuenta" description="El correo con el que entras a Jormenda.">
      <EmailForm currentEmail={OWNER.email} pendingEmail={OWNER.pendingEmail} />
    </ContentSection>
  </SettingsLayout>
);
