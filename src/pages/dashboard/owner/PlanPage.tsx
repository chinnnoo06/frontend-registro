import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { BillingPanel } from '@/components/dashboard/settings/forms/BillingPanel';

// /empresa/plan
export const PlanPage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <ContentSection title="Plan" description="Cuántos trabajadores puedes tener y hasta cuándo está pagado tu servicio." wide>
      <BillingPanel />
    </ContentSection>
  </SettingsLayout>
);
