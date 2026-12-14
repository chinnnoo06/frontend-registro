import type { TAuditEntry } from '@/types/auditLog';

// Bitácora de la empresa del dueño y bitácora de una empresa en el panel del admin.

export const COMPANY_AUDIT_LOG: TAuditEntry[] = [
  { id: 'l1', when: '11 ene · 09:15', who: 'Laura Hernández (dueña)', action: 'Corrigió una marca', detail: 'Fernando Ibarra · salida del 10 ene. Motivo: entregó la unidad a las 5:10.', before: '06:40', after: '05:10' },
  { id: 'l2', when: '8 ene · 18:20', who: 'Laura Hernández (dueña)', action: 'Corrigió una marca', detail: 'Héctor Arriaga · salida del 8 ene. Impugnada por el trabajador.', before: '14:00', after: '13:30' },
  { id: 'l3', when: '8 ene · 10:02', who: 'Laura Hernández (dueña)', action: 'Dio de alta a un trabajador', detail: 'Miguel Ángel Rocha · Operador de tractocamión.' },
  { id: 'l4', when: '6 ene · 09:12', who: 'Laura Hernández (dueña)', action: 'Aprobó una solicitud', detail: 'Rosa María León · salida del 5 ene. Cierre de inventario.', before: '16:02', after: '16:30' },
  { id: 'l5', when: '6 ene · 08:40', who: 'Laura Hernández (dueña)', action: 'Registró una condición', detail: 'Ana Sofía Treviño · lactancia desde el 6 ene.' },
  { id: 'l6', when: '5 ene · 10:40', who: 'Laura Hernández (dueña)', action: 'Rechazó una solicitud', detail: 'Diego Castañeda · entrada del 4 ene. Llegó en la segunda unidad.' },
  { id: 'l7', when: '4 ene · 07:15', who: 'Sistema', action: 'Cerró una jornada', detail: 'Fernando Ibarra · cierre automático tras 9 h sin salida. Queda «a revisar».', after: '06:40' },
  { id: 'l8', when: '2 ene · 12:00', who: 'Laura Hernández (dueña)', action: 'Cambió el inicio de semana', detail: 'De lunes a jueves, desde el 17 de diciembre.' },
];

export const ADMIN_COMPANY_AUDIT_LOG: TAuditEntry[] = [
  { id: 'x1', when: '25 nov 2026 · 11:02', who: 'admin@jormenda.com', action: 'Registró un periodo', detail: 'Cambio de plan a Pyme · 2 meses.' },
  { id: 'x2', when: '25 oct 2026 · 16:40', who: 'admin@jormenda.com', action: 'Registró un periodo', detail: 'Renovación Inicial · 1 mes. Nota: pagó por transferencia.' },
  { id: 'x3', when: '30 sep 2026 · 09:10', who: 'admin@jormenda.com', action: 'Editó la nota de un periodo', detail: 'Periodo de alta.', before: '—', after: 'Primer cliente de transporte.' },
  { id: 'x4', when: '25 sep 2026 · 10:20', who: 'admin@jormenda.com', action: 'Aprobó la empresa', detail: 'Plan Inicial · 1 mes.' },
  { id: 'x5', when: '24 sep 2026 · 18:55', who: 'Laura Hernández (dueña)', action: 'Registró la empresa', detail: 'Con la invitación «Transportes del Bajío».' },
];
