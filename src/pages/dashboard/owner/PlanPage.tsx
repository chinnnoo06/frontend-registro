import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { PlanSummaryCard } from '@/components/dashboard/owner/company/PlanSummaryCard';
import { ServicePeriodsTable } from '@/components/dashboard/owner/company/ServicePeriodsTable';
import { Card } from '@/components/dashboard/ui/Card';
import { PLANS } from '@/utils/data/catalogs';
import { PLAN, SERVICE_PERIODS } from '@/utils/data/company';

// /empresa/plan
export const PlanPage = () => (
  <>
    <PageHeader title="Mi plan" />
    <PageContent>
      <PlanSummaryCard />
      <Card title="Historial de periodos" flush>
        <ServicePeriodsTable periods={SERVICE_PERIODS} />
      </Card>
      <Card title="Planes" footer={<p className="text-xs text-lead lg:text-sm">Precios en pesos mexicanos, más IVA en caso de requerir factura.</p>}>
        <div className="grid gap-5 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`rounded-xl border p-5 ${plan.name === PLAN.name ? 'border-ink ring-1 ring-ink' : 'border-border'}`}>
              <p className="text-sm font-semibold text-ink lg:text-base">{plan.name}{plan.name === PLAN.name && <span className="ms-2.5 text-xs font-semibold text-red-stamp lg:text-xs">Tu plan</span>}</p>
              <p className="mt-2.5 text-2xl font-bold text-ink tabular-nums lg:text-[1.75rem]">{plan.price}<span className="text-sm font-normal text-lead lg:text-sm"> al mes</span></p>
              <p className="mt-1 text-sm text-lead lg:text-sm">Hasta {plan.workers} trabajadores</p>
            </div>
          ))}
        </div>
      </Card>
    </PageContent>
  </>
);
