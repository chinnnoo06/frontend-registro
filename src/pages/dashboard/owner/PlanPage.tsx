import { PlanSummaryCard } from '@/components/dashboard/owner/company/PlanSummaryCard';
import { ServicePeriodsTable } from '@/components/dashboard/owner/company/ServicePeriodsTable';
import { OWNER_SETTINGS_NAV } from '@/components/dashboard/owner/ownerSettingsNav';
import { ContentSection } from '@/components/dashboard/settings/ContentSection';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { cn } from '@/utils/cn';
import { PLANS } from '@/utils/data/catalogs';
import { PLAN, SERVICE_PERIODS } from '@/utils/data/company';

// /empresa/plan
export const PlanPage = () => (
  <SettingsLayout title="Ajustes" description="Tu perfil, los datos de tu empresa y tu plan." nav={OWNER_SETTINGS_NAV}>
    <ContentSection title="Mi plan" description="Cuántos trabajadores puedes tener y hasta cuándo está pagado tu servicio." wide>
      <PlanSummaryCard />
    </ContentSection>
    <ContentSection title="Historial de periodos" description="Cada renovación, alta o cambio de plan que has hecho." wide>
      <div className="overflow-hidden rounded-md border [&>div]:border-t-0">
        <ServicePeriodsTable periods={SERVICE_PERIODS} />
      </div>
    </ContentSection>
    <ContentSection title="Planes" description="Precios en pesos mexicanos al mes, más IVA si requieres factura." wide>
      <div className="grid gap-4 sm:grid-cols-3">
        {PLANS.map((plan) => {
          const current = plan.name === PLAN.name;
          return (
            <div key={plan.name} className={cn('rounded-xl border bg-card p-6 shadow-sm transition-colors', current ? 'border-primary ring-1 ring-primary' : 'hover:border-foreground/20')}>
              <p className="flex items-center justify-between font-semibold">
                {plan.name}
                {current && <span className="text-xs font-medium text-primary">Tu plan</span>}
              </p>
              <p className="cifra mt-3 text-2xl font-bold">
                {plan.price}
                <span className="text-sm font-normal text-muted-foreground"> al mes</span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Hasta {plan.workers} trabajadores</p>
            </div>
          );
        })}
      </div>
    </ContentSection>
  </SettingsLayout>
);
