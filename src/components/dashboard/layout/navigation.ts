import {
  Bell,
  BookText,
  Building2,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Clock,
  CreditCard,
  History,
  LayoutDashboard,
  Link2,
  Scale,
  UserCog,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import type { TNavGroup } from '@/types/navigation';
import { CORRECTIONS } from '@/utils/data/corrections';
import { OWNER_NOTIFICATIONS, WORKER_NOTIFICATIONS } from '@/utils/data/notifications';

const pendingCorrections = CORRECTIONS.filter((correction) => correction.status === 'pending').length;
const ownerUnread = OWNER_NOTIFICATIONS.filter((notification) => !notification.read).length;
const workerUnread = WORKER_NOTIFICATIONS.filter((notification) => !notification.read).length;

export const OWNER_NAV: TNavGroup[] = [
  {
    title: 'Operación',
    items: [
      { title: 'Inicio', url: '/empresa/inicio', icon: LayoutDashboard },
      { title: 'Trabajadores', url: '/empresa/trabajadores', icon: Users },
      { title: 'Corte semanal', url: '/empresa/corte-semanal', icon: Wallet },
      { title: 'Correcciones', url: '/empresa/correcciones', icon: ClipboardCheck, badge: pendingCorrections ? String(pendingCorrections) : undefined },
      { title: 'Avisos legales', url: '/empresa/avisos-legales', icon: Scale },
      { title: 'Bitácora', url: '/empresa/bitacora', icon: BookText },
      { title: 'Notificaciones', url: '/empresa/notificaciones', icon: Bell, badge: ownerUnread ? String(ownerUnread) : undefined },
    ],
  },
  {
    title: 'Tu empresa',
    items: [
      { title: 'Datos', url: '/empresa/datos', icon: Building2 },
      { title: 'Mi plan', url: '/empresa/plan', icon: CreditCard },
      { title: 'Mi perfil', url: '/empresa/perfil', icon: UserCog },
    ],
  },
];

export const ADMIN_NAV: TNavGroup[] = [
  {
    title: 'Administración',
    items: [
      { title: 'Empresas', url: '/admin/empresas', icon: Building2 },
      { title: 'Invitaciones', url: '/admin/invitaciones', icon: Link2 },
      { title: 'Mi cuenta', url: '/admin/mi-cuenta', icon: UserCog },
    ],
  },
];

export const WORKER_NAV: TNavGroup[] = [
  {
    title: 'Mi jornada',
    items: [
      { title: 'Hoy', url: '/trabajador', icon: Clock },
      { title: 'Semana', url: '/trabajador/semana', icon: CalendarDays },
      { title: 'Historial', url: '/trabajador/historial', icon: History },
      { title: 'Correcciones', url: '/trabajador/correcciones', icon: ClipboardList },
      { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: Bell, badge: workerUnread ? String(workerUnread) : undefined },
      { title: 'Perfil', url: '/trabajador/perfil', icon: UserRound },
    ],
  },
];

/** Encuentra el título de la sección actual (para el buscador y los títulos de la pestaña). */
export const findNavItem = (groups: TNavGroup[], pathname: string) =>
  groups
    .flatMap((group) => group.items)
    .sort((a, b) => b.url.length - a.url.length)
    .find((item) => pathname === item.url || pathname.startsWith(`${item.url}/`));
