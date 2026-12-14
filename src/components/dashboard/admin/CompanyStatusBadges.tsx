import type { TAdminCompany } from '@/types/company';
import { StatusBadge } from '../ui/StatusBadge';
import { SERVICE, VALIDATION } from './companyLabels';

type TCompanyStatusBadgesProps = {
  company: TAdminCompany;
};

// Estado de validación y, si está aprobada, estado del servicio.
export const CompanyStatusBadges = ({ company }: TCompanyStatusBadgesProps) => (
  <span className="flex flex-wrap gap-1">
    {company.validation !== 'approved' || !company.service ? (
      <StatusBadge tone={VALIDATION[company.validation].tone}>{VALIDATION[company.validation].label}</StatusBadge>
    ) : (
      <StatusBadge tone={SERVICE[company.service].tone}>{SERVICE[company.service].label}</StatusBadge>
    )}
  </span>
);
