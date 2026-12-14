import { useOutletContext } from 'react-router';
import { CompanyForm } from '@/components/dashboard/owner/company/CompanyForm';
import { LegalDataCard } from '@/components/dashboard/owner/company/LegalDataCard';
import { WeekStartCard } from '@/components/dashboard/owner/company/WeekStartCard';
import { OWNER_SETTINGS_NAV } from '@/components/dashboard/owner/ownerSettingsNav';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import type { TOwnerOutletContext } from '@/types/layout';

// /empresa/datos
export const CompanyDataPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();

  return (
    <SettingsLayout title="Ajustes" description="Tu perfil, los datos de tu empresa y tu plan." nav={OWNER_SETTINGS_NAV}>
      <CompanyForm readOnly={readOnly} />
      <LegalDataCard />
      <WeekStartCard readOnly={readOnly} />
    </SettingsLayout>
  );
};
