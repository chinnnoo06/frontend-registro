import { useState } from 'react';
import { useParams } from 'react-router';
import { HiOutlineClipboardDocumentList, HiOutlinePencil } from 'react-icons/hi2';
import { CompanyActionModal } from '@/components/dashboard/admin/CompanyActionModal';
import { CompanyStatusBadges } from '@/components/dashboard/admin/CompanyStatusBadges';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ServicePeriodsTable } from '@/components/dashboard/owner/company/ServicePeriodsTable';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { IconButton } from '@/components/dashboard/ui/buttons/IconButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Card } from '@/components/dashboard/ui/Card';
import { InfoList } from '@/components/dashboard/ui/InfoList';
import { Notice } from '@/components/dashboard/ui/Notice';
import type { TCompanyAction } from '@/types/company';
import { ADMIN_COMPANIES, ADMIN_SERVICE_PERIODS } from '@/utils/data/admin';
import { NotFoundPage } from '../NotFoundPage';

// /admin/empresas/:companyId — todas las acciones van en modales.
export const AdminCompanyDetailPage = () => {
  const { companyId } = useParams();
  const [action, setAction] = useState<TCompanyAction | null>(null);
  const company = ADMIN_COMPANIES.find((item) => item.id === companyId);

  if (!company) return <NotFoundPage embedded />;

  const isPending = company.validation === 'pending';
  const isApproved = company.validation === 'approved';

  return (
    <>
      <PageHeader
        back={{ href: '/admin/empresas', label: 'Empresas' }}
        title={company.tradeName}
        description={<span className="flex flex-wrap items-center gap-2.5">{company.legalName} <CompanyStatusBadges company={company} /></span>}
        actions={
          <>
            <LinkButton href={`/admin/empresas/${company.id}/bitacora`} variant="outline"><HiOutlineClipboardDocumentList className={BUTTON_ICON} aria-hidden /> Bitácora</LinkButton>
            {isPending && (
              <>
                <ActionButton variant="outline" onClick={() => setAction('reject')}>Rechazar</ActionButton>
                <ActionButton onClick={() => setAction('approve')}>Aprobar</ActionButton>
              </>
            )}
            {isApproved && (company.service === 'suspended' ? (
              <ActionButton onClick={() => setAction('reactivate')}>Reactivar</ActionButton>
            ) : (
              <ActionButton variant="outline" onClick={() => setAction('suspend')}>Suspender</ActionButton>
            ))}
          </>
        }
      />
      <PageContent>
        {company.rejectionReason && <Notice title="Motivo del rechazo">{company.rejectionReason}</Notice>}
        <div className="grid gap-5 xl:grid-cols-2 lg:gap-10">
          <Card title="Empresa" action={<ActionButton size="sm" variant="ghost" onClick={() => setAction('rename')}>Cambiar razón social</ActionButton>}>
            <InfoList
              items={[
                { label: 'Razón social', value: company.legalName },
                { label: 'Tipo de persona', value: company.personType },
                { label: 'RFC', value: company.rfc },
                { label: 'Giro', value: company.industry },
                { label: 'Estado', value: company.state },
                { label: 'Alta', value: company.createdAt },
              ]}
            />
          </Card>
          <div className="space-y-5 lg:space-y-10">
            <Card title="Dueño">
              <InfoList
                items={[
                  { label: 'Nombre', value: company.ownerName },
                  { label: 'Correo', value: company.ownerEmail },
                  { label: 'Teléfono', value: company.ownerPhone },
                ]}
              />
            </Card>
            <Card title="Servicio">
              <InfoList
                items={[
                  { label: 'Plan', value: company.plan ?? '—' },
                  { label: 'Vence', value: company.expiresAt ?? '—' },
                  { label: 'Trabajadores activos', value: company.activeWorkers },
                ]}
              />
            </Card>
          </div>
        </div>
        {isApproved && (
          <Card
            title="Periodos de servicio"
            flush
            action={
              <div className="flex flex-wrap gap-2.5">
                <ActionButton size="sm" variant="outline" onClick={() => setAction('void')}>Anular el último</ActionButton>
                <ActionButton size="sm" onClick={() => setAction('period')}>Registrar periodo</ActionButton>
              </div>
            }
          >
            <ServicePeriodsTable
              periods={ADMIN_SERVICE_PERIODS}
              showNote
              renderActions={() => (
                <IconButton aria-label="Editar la nota" size="sm" onClick={() => setAction('note')}>
                  <HiOutlinePencil className="size-4 lg:size-4" aria-hidden />
                </IconButton>
              )}
            />
          </Card>
        )}
      </PageContent>
      <CompanyActionModal action={action} onClose={() => setAction(null)} />
    </>
  );
};
