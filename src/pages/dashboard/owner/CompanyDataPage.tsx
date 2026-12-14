import { useOutletContext } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { CompanyForm } from '@/components/dashboard/owner/company/CompanyForm';
import { LegalDataCard } from '@/components/dashboard/owner/company/LegalDataCard';
import { WeekStartCard } from '@/components/dashboard/owner/company/WeekStartCard';
import type { TOwnerOutletContext } from '@/types/layout';

// /empresa/datos
export const CompanyDataPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();

  return (
    <>
      <PageHeader title="Datos de la empresa" />
      <PageContent className="grid gap-5 space-y-0! lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
        <CompanyForm readOnly={readOnly} />
        <div className="space-y-5 lg:space-y-10">
          <LegalDataCard />
          <WeekStartCard readOnly={readOnly} />
        </div>
      </PageContent>
    </>
  );
};
