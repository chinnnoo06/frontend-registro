// Empresas e invitaciones (panel del admin) y periodos de servicio (dueño y admin).

export type TValidationStatus = 'pending' | 'approved' | 'rejected';

export type TServiceStatus = 'current' | 'expiring' | 'grace' | 'expired' | 'suspended';

export type TPlanName = 'Inicial' | 'Pyme' | 'Empresa';

export type TServicePeriod = {
  id: string;
  plan: TPlanName;
  kind: 'Alta' | 'Renovación' | 'Cambio de plan';
  months: number;
  start: string;
  end: string;
  amount: string;
  status: 'Vigente' | 'Concluido' | 'Anulado';
  note?: string;
};

export type TAdminCompany = {
  id: string;
  tradeName: string;
  legalName: string;
  rfc: string;
  personType: 'Persona moral' | 'Persona física';
  industry: string;
  state: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  validation: TValidationStatus;
  service?: TServiceStatus;
  expiresAt?: string;
  activeWorkers: number;
  plan?: TPlanName;
  createdAt: string;
  rejectionReason?: string;
};

export type TInvitationStatus = 'current' | 'used' | 'expired' | 'revoked';

export type TInvitation = {
  id: string;
  note: string;
  createdAt: string;
  expiresAt: string;
  status: TInvitationStatus;
  usedBy?: string;
};

/** Filtro de la lista de empresas: por validación o por servicio (no se combinan). */
export type TCompanyFilter = { by: 'validation'; value: TValidationStatus } | { by: 'service'; value: TServiceStatus } | null;

/** Acciones del detalle de una empresa (cada una abre su modal). */
export type TCompanyAction = 'approve' | 'reject' | 'suspend' | 'reactivate' | 'rename' | 'period' | 'void' | 'note';
