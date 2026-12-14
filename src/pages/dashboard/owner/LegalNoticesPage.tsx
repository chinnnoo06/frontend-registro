import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { Card } from '@/components/dashboard/ui/Card';
import { LegalNoticeList } from '@/components/dashboard/owner/legal-notices/LegalNoticeList';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { COMPANY } from '@/utils/data/company';
import { LEGAL_NOTICES, WARNINGS } from '@/utils/data/warnings';

// /empresa/avisos-legales — alertas activas arriba; catálogo general y del giro abajo.
export const LegalNoticesPage = () => (
  <>
    <PageHeader title="Avisos legales" description={<WarningsLegend />} />
    <PageContent>
      <Card title="Alertas activas" description="Lo que hoy aplica a tu gente." flush>
        <WarningList warnings={WARNINGS} />
      </Card>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <Card title="Generales" flush>
          <LegalNoticeList items={LEGAL_NOTICES.general} />
        </Card>
        <Card title={`De tu giro: ${COMPANY.industry}`} flush>
          <LegalNoticeList items={LEGAL_NOTICES.industry} />
        </Card>
      </div>
    </PageContent>
  </>
);
