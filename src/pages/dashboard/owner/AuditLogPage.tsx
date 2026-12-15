import { AuditLogTable } from '@/components/dashboard/audit-log/AuditLogTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { ExportMenu } from '@/components/dashboard/export/ExportMenu';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { COMPANY_AUDIT_LOG } from '@/utils/data/auditLog';

// /empresa/bitacora — tabla con búsqueda, filtros y «Cargar más».
export const AuditLogPage = () => {
  const loading = useDemoLoading();

  return (
    <>
      <PageHeader
        title="Bitácora"
        description="Quién cambió qué y cuándo. No se puede editar ni borrar."
        actions={<ExportMenu fileParts={['bitacora', '2027-01-11']} formats={['pdf', 'csv']} label="Exportar bitácora" />}
      />
      <PageContent>{loading ? <TableSkeleton columns={4} /> : <AuditLogTable entries={COMPANY_AUDIT_LOG} />}</PageContent>
    </>
  );
};
