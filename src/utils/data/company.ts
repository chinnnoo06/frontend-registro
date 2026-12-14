import type { TServicePeriod } from '@/types/company';

// Empresa y dueño de la demo (panel /empresa).

export const COMPANY = {
  tradeName: 'Transportes del Bajío',
  legalName: 'Transportes Hernández del Bajío, S.A. de C.V.',
  personType: 'Persona moral',
  rfc: 'THB150312KQ8',
  industry: 'Transporte',
  address: 'Av. Insurgentes 1450, Col. Industrial, 37490 León, Gto.',
  state: 'Guanajuato',
  timeZone: 'Centro (Ciudad de México)',
  initials: 'TB',
  weekStart: 'Lunes',
  scheduledWeekStart: { day: 'Jueves', from: '17 de diciembre', shortWeek: 'Del 14 al 16 será una semana corta.' },
};

export const OWNER = {
  name: 'Laura Hernández',
  initials: 'LH',
  email: 'laura@transportesdelbajio.mx',
  pendingEmail: 'laura.hernandez@transportesdelbajio.mx',
  phone: '477 118 2045',
};

export const PLAN = {
  name: 'Pyme' as const,
  activeWorkers: 14,
  workerLimit: 20,
  status: 'expiring' as const,
  expiresAt: '24 de enero de 2027',
  daysLeft: 13,
  graceDays: 7,
};

export const SERVICE_PERIODS: TServicePeriod[] = [
  { id: 'p3', plan: 'Pyme', kind: 'Cambio de plan', months: 2, start: '25 nov 2026', end: '24 ene 2027', amount: '$1,700.00', status: 'Vigente' },
  { id: 'p2', plan: 'Inicial', kind: 'Renovación', months: 1, start: '25 oct 2026', end: '24 nov 2026', amount: '$450.00', status: 'Concluido' },
  { id: 'p1', plan: 'Inicial', kind: 'Alta', months: 1, start: '25 sep 2026', end: '24 oct 2026', amount: '$450.00', status: 'Concluido' },
];
