import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { getCompaniesColumns } from '@/components/dashboard/admin/companiesColumns';
import { SERVICE, VALIDATION } from '@/components/dashboard/admin/companyLabels';
import { DataTable } from '@/components/dashboard/data-table/DataTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { ADMIN_COMPANIES } from '@/utils/data/admin';

const STATUS_OPTIONS = [...new Set([...Object.values(VALIDATION), ...Object.values(SERVICE)].map(({ label }) => label))]
  .filter((label) => label !== 'Aprobada')
  .map((label) => ({ label, value: label }));

// /admin/empresas
export const AdminCompaniesPage = () => {
  const loading = useDemoLoading();
  const navigate = useNavigate();
  const columns = useMemo(() => getCompaniesColumns(navigate), [navigate]);
  const pending = ADMIN_COMPANIES.filter((company) => company.validation === 'pending').length;

  return (
    <>
      <PageHeader title="Empresas" description={`Revisa los registros y el servicio de cada empresa. ${pending} esperan revisión.`} />
      <PageContent>
        {loading ? (
          <TableSkeleton />
        ) : (
        <DataTable
          data={ADMIN_COMPANIES}
          columns={columns}
          searchKey="legalName"
          searchPlaceholder="Buscar por razón social…"
          filters={[{ columnId: 'status', title: 'Estado', options: STATUS_OPTIONS }]}
          emptyText="No hay empresas con esos filtros."
        />
        )}
      </PageContent>
    </>
  );
};
