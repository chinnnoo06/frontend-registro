import { useState } from 'react';
import { CompaniesTable } from '@/components/dashboard/admin/CompaniesTable';
import { CompanyFilters } from '@/components/dashboard/admin/CompanyFilters';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import type { TCompanyFilter } from '@/types/company';
import { ADMIN_COMPANIES } from '@/utils/data/admin';

// /admin/empresas
export const AdminCompaniesPage = () => {
  const [filter, setFilter] = useState<TCompanyFilter>(null);
  const companies = ADMIN_COMPANIES.filter((company) => {
    if (!filter) return true;
    if (filter.by === 'validation') return company.validation === filter.value;
    return company.validation === 'approved' && company.service === filter.value;
  });

  return (
    <>
      <PageHeader title="Empresas" description={`${ADMIN_COMPANIES.filter((company) => company.validation === 'pending').length} esperan revisión.`} />
      <PageContent>
        <Card flush>
          <div className="p-5">
            <CompanyFilters value={filter} onChange={setFilter} />
          </div>
          {companies.length ? <CompaniesTable companies={companies} /> : <EmptyState title="No hay empresas con ese estado" />}
        </Card>
      </PageContent>
    </>
  );
};
