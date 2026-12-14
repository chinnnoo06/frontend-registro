import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { ProfileForm } from '@/components/dashboard/settings/forms/ProfileForm';
import { OWNER } from '@/utils/data/company';

// /empresa/perfil
export const OwnerProfilePage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <ContentSection title="Perfil" description="Así te ve tu gente en la app y en los registros.">
      <ProfileForm name={OWNER.name} phone={OWNER.phone} initials={OWNER.initials} />
    </ContentSection>
  </SettingsLayout>
);
