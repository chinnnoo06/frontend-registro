import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { HiOutlineCalendar, HiOutlineClipboardDocumentList, HiOutlineCreditCard, HiOutlineEnvelope, HiOutlinePhone, HiOutlineUsers } from 'react-icons/hi2';
import { CompanyActionModal } from '@/components/dashboard/admin/CompanyActionModal';
import { CompanyStatusBadges } from '@/components/dashboard/admin/CompanyStatusBadges';
import { getServicePeriodsColumns } from '@/components/dashboard/admin/servicePeriodsColumns';
import { DataTable } from '@/components/dashboard/data-table/DataTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { InfoList } from '@/components/dashboard/ui/InfoList';
import { Notice } from '@/components/dashboard/ui/Notice';
import { Avatar, AvatarFallback } from '@/components/dashboard/ui/shadcn/avatar';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { StatCard } from '@/components/dashboard/ui/StatCard';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TCompanyAction } from '@/types/company';
import { stagger } from '@/utils/motion/variants';
import { ADMIN_COMPANIES, ADMIN_SERVICE_PERIODS } from '@/utils/data/admin';
import { NotFoundPage } from '../NotFoundPage';

const initialsOf = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

// /admin/empresas/:companyId — métricas arriba, datos de la empresa y del dueño, y periodos; las acciones van en diálogos.
export const AdminCompanyDetailPage = () => {
  const { companyId } = useParams();
  const loading = useDemoLoading();
  const [action, setAction] = useState<TCompanyAction | null>(null);
  const columns = useMemo(() => getServicePeriodsColumns(() => setAction('note')), []);
  const company = ADMIN_COMPANIES.find((item) => item.id === companyId);

  if (!company) return <NotFoundPage embedded />;

  const isPending = company.validation === 'pending';
  const isApproved = company.validation === 'approved';

  return (
    <>
      <PageHeader
        back={{ href: '/admin/empresas', label: 'Empresas' }}
        title={company.tradeName}
        description={
          <span className="flex flex-wrap items-center gap-2">
            {company.legalName} <CompanyStatusBadges company={company} />
          </span>
        }
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to={`/admin/empresas/${company.id}/bitacora`}>
                <HiOutlineClipboardDocumentList size={18} /> Bitácora
              </Link>
            </Button>
            {isPending && (
              <>
                <Button variant="outline" onClick={() => setAction('reject')}>Rechazar</Button>
                <Button onClick={() => setAction('approve')}>Aprobar</Button>
              </>
            )}
            {isApproved &&
              (company.service === 'suspended' ? (
                <Button onClick={() => setAction('reactivate')}>Reactivar</Button>
              ) : (
                <Button variant="outline" onClick={() => setAction('suspend')}>Suspender</Button>
              ))}
          </>
        }
      />
      <PageContent>
        {loading ? (
          <DashboardSkeleton />
        ) : (
          <>
            {company.rejectionReason && <Notice title="Motivo del rechazo">{company.rejectionReason}</Notice>}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard style={stagger(0)} label="Plan" value={company.plan ?? '—'} caption={isApproved ? 'plan contratado' : 'sin aprobar todavía'} icon={<HiOutlineCreditCard />} />
              <StatCard style={stagger(1)} label="Vence" value={company.expiresAt ?? '—'} caption="fin del periodo vigente" icon={<HiOutlineCalendar />} />
              <StatCard style={stagger(2)} label="Trabajadores activos" value={company.activeWorkers} caption="con cuenta en la app" icon={<HiOutlineUsers />} />
              <StatCard style={stagger(3)} label="Alta" value={company.createdAt} caption="fecha de registro" icon={<HiOutlineClipboardDocumentList />} />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
              <Card
                className="lg:col-span-4"
                title="Empresa"
                description="Datos fiscales con los que se registró."
                action={
                  <Button size="sm" variant="outline" onClick={() => setAction('rename')}>
                    Cambiar razón social
                  </Button>
                }
              >
                <InfoList
                  items={[
                    { label: 'Razón social', value: company.legalName },
                    { label: 'Tipo de persona', value: company.personType },
                    { label: 'RFC', value: company.rfc },
                    { label: 'Giro', value: company.industry },
                    { label: 'Estado', value: company.state },
                  ]}
                />
              </Card>
              <Card className="lg:col-span-3" title="Dueño" description="Quien administra la empresa en Jormenda.">
                <div className="flex items-center gap-4">
                  <Avatar className="size-9">
                    <AvatarFallback>{initialsOf(company.ownerName)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm leading-none font-medium">{company.ownerName}</p>
                    <p className="truncate text-sm text-muted-foreground">{company.ownerEmail}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={`mailto:${company.ownerEmail}`}>
                      <HiOutlineEnvelope /> Escribir correo
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`tel:${company.ownerPhone.replace(/\s/g, '')}`}>
                      <HiOutlinePhone /> {company.ownerPhone}
                    </a>
                  </Button>
                </div>
              </Card>
            </div>

            <Card
              title="Periodos de servicio"
              description="Cada alta, renovación o cambio de plan. Los anulados se conservan tachados."
              action={
                isApproved && (
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => setAction('void')}>Anular el último</Button>
                    <Button size="sm" onClick={() => setAction('period')}>Registrar periodo</Button>
                  </div>
                )
              }
            >
              {isApproved ? (
                <DataTable
                  data={ADMIN_SERVICE_PERIODS}
                  columns={columns}
                  filters={[{ columnId: 'status', title: 'Estado', options: ['Vigente', 'Concluido', 'Anulado'].map((value) => ({ label: value, value })) }]}
                  searchKey="note"
                  searchPlaceholder="Buscar en las notas…"
                  emptyText="No hay periodos con estos filtros."
                />
              ) : (
                <EmptyState
                  title="Todavía no hay periodos"
                  icon={<HiOutlineCreditCard />}
                  action={isPending && <Button size="sm" onClick={() => setAction('approve')}>Aprobar y registrar el primero</Button>}
                >
                  El primer periodo se registra al aprobar la empresa.
                </EmptyState>
              )}
            </Card>
          </>
        )}
      </PageContent>
      <CompanyActionModal action={action} onClose={() => setAction(null)} />
    </>
  );
};
