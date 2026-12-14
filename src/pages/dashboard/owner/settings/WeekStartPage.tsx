import { useOutletContext } from 'react-router';
import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { WeekStartForm } from '@/components/dashboard/settings/forms/WeekStartForm';
import type { TOwnerOutletContext } from '@/types/layout';

// /empresa/datos/semana
export const WeekStartPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      <ContentSection title="Semana laboral" description="El día en que empieza cada semana. Con él se cuentan las horas y el corte semanal.">
        <WeekStartForm readOnly={readOnly} />
      </ContentSection>
    </SettingsLayout>
  );
};
