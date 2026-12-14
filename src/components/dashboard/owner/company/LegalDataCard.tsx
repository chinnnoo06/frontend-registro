import { MessageCircle } from 'lucide-react';
import { COMPANY } from '@/utils/data/company';
import { ContentSection } from '../../settings/ContentSection';
import { InfoList } from '../../ui/InfoList';

// Datos legales en solo lectura.
export const LegalDataCard = () => (
  <ContentSection title="Datos legales" description="Se registraron al dar de alta tu empresa y no se editan desde aquí.">
    <InfoList
      items={[
        { label: 'Tipo de persona', value: COMPANY.personType },
        { label: 'Razón social', value: COMPANY.legalName },
        { label: 'RFC', value: COMPANY.rfc },
      ]}
    />
    <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
      <MessageCircle className="size-4" aria-hidden />
      Para cambiar la razón social o el RFC, escríbenos por WhatsApp.
    </a>
  </ContentSection>
);
