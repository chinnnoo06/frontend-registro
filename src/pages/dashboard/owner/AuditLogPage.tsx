import { AuditLogList } from '@/components/dashboard/audit-log/AuditLogList';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { COMPANY_AUDIT_LOG } from '@/utils/data/auditLog';

// /empresa/bitacora — paginada con «Cargar más».
export const AuditLogPage = () => (
  <>
    <PageHeader title="Bitácora" description="Quién cambió qué y cuándo. No se puede editar ni borrar." />
    <PageContent>
      <Card flush footer={<div className="flex justify-center"><ActionButton variant="outline">Cargar más</ActionButton></div>}>
        <AuditLogList entries={COMPANY_AUDIT_LOG} />
      </Card>
    </PageContent>
  </>
);
