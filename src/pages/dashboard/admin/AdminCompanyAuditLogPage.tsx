import { useParams } from 'react-router';
import { AuditLogTable } from '@/components/dashboard/audit-log/AuditLogTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { ADMIN_COMPANIES } from '@/utils/data/admin';
import { ADMIN_COMPANY_AUDIT_LOG } from '@/utils/data/auditLog';
import { NotFoundPage } from '../NotFoundPage';

// /admin/empresas/:companyId/bitacora — solo cambios de la empresa y de sus periodos.
export const AdminCompanyAuditLogPage = () => {
  const { companyId } = useParams();
  const loading = useDemoLoading();
  const company = ADMIN_COMPANIES.find((item) => item.id === companyId);

  if (!company) return <NotFoundPage embedded />;

  return (
    <>
      <PageHeader back={{ href: `/admin/empresas/${company.id}`, label: company.tradeName }} title="Bitácora" description="Cambios de la empresa y de sus periodos." />
      <PageContent>
        {loading ? <TableSkeleton columns={4} /> : <AuditLogTable entries={ADMIN_COMPANY_AUDIT_LOG} />}
      </PageContent>
    </>
  );
};
