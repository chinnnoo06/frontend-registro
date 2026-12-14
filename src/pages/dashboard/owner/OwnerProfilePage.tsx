import { OWNER_SETTINGS_NAV } from '@/components/dashboard/owner/ownerSettingsNav';
import { OwnerProfileForms } from '@/components/dashboard/owner/profile/OwnerProfileForms';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { OWNER } from '@/utils/data/company';

// /empresa/perfil
export const OwnerProfilePage = () => (
  <SettingsLayout title="Ajustes" description="Tu perfil, los datos de tu empresa y tu plan." nav={OWNER_SETTINGS_NAV}>
    <OwnerProfileForms pendingEmail={OWNER.pendingEmail} />
  </SettingsLayout>
);
