import type { TInvitationStatus, TServiceStatus, TValidationStatus } from '@/types/company';
import type { TStatusTone } from '@/types/status';

export const VALIDATION: Record<TValidationStatus, { label: string; tone: TStatusTone }> = {
  pending: { label: 'Pendiente', tone: 'alert' },
  approved: { label: 'Aprobada', tone: 'active' },
  rejected: { label: 'Rechazada', tone: 'muted' },
};

export const SERVICE: Record<TServiceStatus, { label: string; tone: TStatusTone }> = {
  current: { label: 'Vigente', tone: 'active' },
  expiring: { label: 'Por vencer', tone: 'alert' },
  grace: { label: 'En gracia', tone: 'alert' },
  expired: { label: 'Vencido', tone: 'ink' },
  suspended: { label: 'Suspendida', tone: 'primary' },
};

export const INVITATION: Record<TInvitationStatus, { label: string; tone: TStatusTone }> = {
  current: { label: 'Vigente', tone: 'active' },
  used: { label: 'Usada', tone: 'ink' },
  expired: { label: 'Vencida', tone: 'muted' },
  revoked: { label: 'Revocada', tone: 'muted' },
};
