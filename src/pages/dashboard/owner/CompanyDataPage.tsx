import { useOutletContext } from 'react-router';
import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { CompanyForm } from '@/components/dashboard/settings/forms/CompanyForm';
import type { TOwnerOutletContext } from '@/types/layout';

// /empresa/datos
export const CompanyDataPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      <ContentSection title="Empresa" description="Aparecen en los registros, el corte semanal y la app de tu gente.">
        <CompanyForm readOnly={readOnly} />
      </ContentSection>
    </SettingsLayout>
  );
};
