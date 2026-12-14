import type { TAdminCompany, TInvitation, TServicePeriod } from '@/types/company';

// Panel del administrador: empresas, invitaciones y periodos.

export const ADMIN_USER = { name: 'Administrador', email: 'admin@jormenda.com', initials: 'AD' };

export const ADMIN_COMPANIES: TAdminCompany[] = [
  { id: 'e1', tradeName: 'Transportes del Bajío', legalName: 'Transportes Hernández del Bajío, S.A. de C.V.', rfc: 'THB150312KQ8', personType: 'Persona moral', industry: 'Transporte', state: 'Guanajuato', ownerName: 'Laura Hernández', ownerEmail: 'laura@transportesdelbajio.mx', ownerPhone: '477 118 2045', validation: 'approved', service: 'expiring', expiresAt: '24 ene 2027', activeWorkers: 14, plan: 'Pyme', createdAt: '24 sep 2026' },
  { id: 'e2', tradeName: 'Fletes Rápidos Querétaro', legalName: 'Fletes Rápidos de Querétaro, S. de R.L.', rfc: 'FRQ190805AB3', personType: 'Persona moral', industry: 'Transporte', state: 'Querétaro', ownerName: 'Óscar Medina', ownerEmail: 'gerencia@fletesrapidos.mx', ownerPhone: '442 210 8890', validation: 'pending', activeWorkers: 0, createdAt: '10 ene 2027' },
  { id: 'e3', tradeName: 'La Cocina de Doña Rosa', legalName: 'Rosa Elvira Paredes Luna', rfc: 'PALR780214H52', personType: 'Persona física', industry: 'Restaurantes y comercio', state: 'Puebla', ownerName: 'Rosa Paredes', ownerEmail: 'rosa.paredes@gmail.com', ownerPhone: '222 115 4021', validation: 'pending', activeWorkers: 0, createdAt: '9 ene 2027' },
  { id: 'e4', tradeName: 'Logística Monterrey Norte', legalName: 'Logística Monterrey Norte, S.A. de C.V.', rfc: 'LMN170622TT1', personType: 'Persona moral', industry: 'Transporte', state: 'Nuevo León', ownerName: 'Daniel Cantú', ownerEmail: 'dcantu@lmnorte.mx', ownerPhone: '81 1450 2231', validation: 'approved', service: 'current', expiresAt: '1 mar 2027', activeWorkers: 32, plan: 'Empresa', createdAt: '2 dic 2026' },
  { id: 'e5', tradeName: 'Ferretería El Clavo', legalName: 'Ferretería El Clavo de Puebla, S.A. de C.V.', rfc: 'FCP120101XX0', personType: 'Persona moral', industry: 'General', state: 'Puebla', ownerName: 'Mónica Ruiz', ownerEmail: 'monica@elclavo.mx', ownerPhone: '222 308 5512', validation: 'rejected', activeWorkers: 0, createdAt: '5 ene 2027', rejectionReason: 'El RFC no coincide con la razón social.' },
  { id: 'e6', tradeName: 'Mudanzas Express GDL', legalName: 'Mudanzas Express de Guadalajara, S.A. de C.V.', rfc: 'MEG200310PL4', personType: 'Persona moral', industry: 'Transporte', state: 'Jalisco', ownerName: 'Arturo Navarro', ownerEmail: 'arturo@mudanzasexpress.mx', ownerPhone: '33 3610 7788', validation: 'approved', service: 'grace', expiresAt: '5 ene 2027', activeWorkers: 8, plan: 'Inicial', createdAt: '20 nov 2026' },
  { id: 'e7', tradeName: 'Grúas del Centro', legalName: 'Grúas y Arrastres del Centro, S.A. de C.V.', rfc: 'GAC160909RT2', personType: 'Persona moral', industry: 'Transporte', state: 'San Luis Potosí', ownerName: 'Ernesto Salazar', ownerEmail: 'ernesto@gruasdelcentro.mx', ownerPhone: '444 812 3300', validation: 'approved', service: 'expired', expiresAt: '20 dic 2026', activeWorkers: 6, plan: 'Inicial', createdAt: '20 oct 2026' },
  { id: 'e8', tradeName: 'Panadería San Juan', legalName: 'Juan Carlos Ríos Vega', rfc: 'RIVJ800505PQ9', personType: 'Persona física', industry: 'Restaurantes y comercio', state: 'Jalisco', ownerName: 'Juan Carlos Ríos', ownerEmail: 'panaderiasanjuan@gmail.com', ownerPhone: '33 1290 4455', validation: 'approved', service: 'suspended', expiresAt: '15 feb 2027', activeWorkers: 4, plan: 'Inicial', createdAt: '1 dic 2026' },
];

export const ADMIN_SERVICE_PERIODS: TServicePeriod[] = [
  { id: 'p3', plan: 'Pyme', kind: 'Cambio de plan', months: 2, start: '25 nov 2026', end: '24 ene 2027', amount: '$1,700.00', status: 'Vigente', note: 'Pasó de 10 a 14 trabajadores.' },
  { id: 'p2b', plan: 'Pyme', kind: 'Renovación', months: 1, start: '25 nov 2026', end: '24 dic 2026', amount: '$850.00', status: 'Anulado', note: 'Se registró por error.' },
  { id: 'p2', plan: 'Inicial', kind: 'Renovación', months: 1, start: '25 oct 2026', end: '24 nov 2026', amount: '$450.00', status: 'Concluido', note: 'Pagó por transferencia.' },
  { id: 'p1', plan: 'Inicial', kind: 'Alta', months: 1, start: '25 sep 2026', end: '24 oct 2026', amount: '$450.00', status: 'Concluido', note: 'Primer cliente de transporte.' },
];

export const INVITATIONS: TInvitation[] = [
  { id: 'i1', note: 'Fletes Rápidos Querétaro · Óscar', createdAt: '8 ene · 10:20', expiresAt: '15 ene · 10:20', status: 'used', usedBy: 'Fletes Rápidos Querétaro' },
  { id: 'i2', note: 'Panadería La Espiga · por WhatsApp', createdAt: '10 ene · 17:05', expiresAt: '17 ene · 17:05', status: 'current' },
  { id: 'i3', note: 'Grúas Hidalgo · referido de Daniel', createdAt: '9 ene · 12:40', expiresAt: '16 ene · 12:40', status: 'current' },
  { id: 'i4', note: 'Transportes Lagos', createdAt: '2 ene · 09:00', expiresAt: '9 ene · 09:00', status: 'expired' },
  { id: 'i5', note: 'Prueba interna', createdAt: '1 ene · 11:30', expiresAt: '8 ene · 11:30', status: 'revoked' },
];

export const NEW_INVITATION_LINK = 'https://jormenda.com/registro?token=7Fq2-K9xd-L1mP';
