import { HiOutlineShieldCheck } from 'react-icons/hi2';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { LegalNoticeList } from '@/components/dashboard/owner/legal-notices/LegalNoticeList';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/dashboard/ui/shadcn/tabs';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { WarningList } from '@/components/dashboard/warnings/WarningList';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { COMPANY } from '@/utils/data/company';
import { LEGAL_NOTICES, WARNINGS } from '@/utils/data/warnings';

// /empresa/avisos-legales — pestañas como el inicio de la referencia: alertas activas, generales y del giro.
export const LegalNoticesPage = () => {
  const loading = useDemoLoading();

  return (
    <>
      <PageHeader title="Avisos legales" description="Lo que dice la ley sobre la jornada y qué de eso aplica hoy a tu gente." />
      <PageContent>
        {loading ? (
          <TableSkeleton rows={5} columns={2} toolbar={false} />
        ) : (
          <Tabs defaultValue="activas" className="space-y-4">
            <div className="w-full overflow-x-auto pb-2">
              <TabsList>
                <TabsTrigger value="activas">Alertas activas ({WARNINGS.length})</TabsTrigger>
                <TabsTrigger value="generales">Generales</TabsTrigger>
                <TabsTrigger value="giro">De tu giro</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="activas">
              <Card title="Alertas activas" description="Lo que hoy aplica a tu gente, de lo más urgente a lo informativo." footer={<WarningsLegend />} flush>
                {WARNINGS.length ? (
                  <WarningList warnings={WARNINGS} />
                ) : (
                  <EmptyState title="Sin alertas por ahora" icon={<HiOutlineShieldCheck />}>Cuando alguien se acerque a un límite de la ley te lo mostramos aquí.</EmptyState>
                )}
              </Card>
            </TabsContent>
            <TabsContent value="generales">
              <Card title="Generales" description="Aplican a todas las empresas." flush>
                <LegalNoticeList items={LEGAL_NOTICES.general} />
              </Card>
            </TabsContent>
            <TabsContent value="giro">
              <Card title={`De tu giro: ${COMPANY.industry}`} description="Aplican por el tipo de negocio que registraste." flush>
                <LegalNoticeList items={LEGAL_NOTICES.industry} />
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </PageContent>
    </>
  );
};
