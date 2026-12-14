import { useParams } from 'react-router';
import { AuditLogList } from '@/components/dashboard/audit-log/AuditLogList';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { ADMIN_COMPANIES } from '@/utils/data/admin';
import { ADMIN_COMPANY_AUDIT_LOG } from '@/utils/data/auditLog';
import { NotFoundPage } from '../NotFoundPage';

// /admin/empresas/:companyId/bitacora — solo cambios de la empresa y de sus periodos.
export const AdminCompanyAuditLogPage = () => {
  const { companyId } = useParams();
  const company = ADMIN_COMPANIES.find((item) => item.id === companyId);

  if (!company) return <NotFoundPage embedded />;

  return (
    <>
      <PageHeader back={{ href: `/admin/empresas/${company.id}`, label: company.tradeName }} title="Bitácora" description="Cambios de la empresa y de sus periodos." />
      <PageContent>
        <Card flush footer={<div className="flex justify-center"><ActionButton variant="outline">Cargar más</ActionButton></div>}>
          <AuditLogList entries={ADMIN_COMPANY_AUDIT_LOG} />
        </Card>
      </PageContent>
    </>
  );
};
