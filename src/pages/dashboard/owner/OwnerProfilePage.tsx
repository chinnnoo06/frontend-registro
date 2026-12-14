import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { OwnerProfileForms } from '@/components/dashboard/owner/profile/OwnerProfileForms';
import { OWNER } from '@/utils/data/company';

// /empresa/perfil
export const OwnerProfilePage = () => (
  <>
    <PageHeader title="Mi perfil" />
    <PageContent>
      <OwnerProfileForms pendingEmail={OWNER.pendingEmail} />
    </PageContent>
  </>
);
