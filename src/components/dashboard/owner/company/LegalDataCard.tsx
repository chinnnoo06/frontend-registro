import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { COMPANY } from '@/utils/data/company';
import { Card } from '../../ui/Card';
import { InfoList } from '../../ui/InfoList';

// Datos legales en solo lectura.
export const LegalDataCard = () => (
  <Card
    title="Datos legales"
    description="No se pueden editar desde aquí."
    footer={
      <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sm text-lead hover:text-ink lg:text-sm">
        <HiOutlineChatBubbleLeftRight className="size-4 lg:size-4.5" aria-hidden />
        Para cambiar la razón social, contáctanos por WhatsApp.
      </a>
    }
  >
    <InfoList
      items={[
        { label: 'Tipo de persona', value: COMPANY.personType },
        { label: 'Razón social', value: COMPANY.legalName },
        { label: 'RFC', value: COMPANY.rfc },
      ]}
    />
  </Card>
);
