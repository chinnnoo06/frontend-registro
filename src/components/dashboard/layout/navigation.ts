import type { IconType } from 'react-icons';
import {
  HiOutlineBell,
  HiOutlineBookOpen,
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineClipboardDocumentCheck,
  HiOutlineClock,
  HiOutlineCreditCard,
  HiOutlineHome,
  HiOutlineLink,
  HiOutlineQueueList,
  HiOutlineScale,
  HiOutlineUserCircle,
  HiOutlineUsers,
} from 'react-icons/hi2';
import { CORRECTIONS } from '@/utils/data/corrections';
import { OWNER_NOTIFICATIONS } from '@/utils/data/notifications';

// Menús de cada panel. El contador sale de los datos de ejemplo.

export type TNavItem = { label: string; href: string; icon: IconType; count?: number };
export type TNavGroup = { label: string; items: TNavItem[] };

const pendingCorrections = CORRECTIONS.filter((correction) => correction.status === 'pending').length;
const unreadOwner = OWNER_NOTIFICATIONS.filter((notification) => !notification.read).length;

export const OWNER_NAV: TNavGroup[] = [
  {
    label: 'Operación',
    items: [
      { label: 'Inicio', href: '/empresa/inicio', icon: HiOutlineHome },
      { label: 'Trabajadores', href: '/empresa/trabajadores', icon: HiOutlineUsers },
      { label: 'Corte semanal', href: '/empresa/corte-semanal', icon: HiOutlineCalendarDays },
      { label: 'Correcciones', href: '/empresa/correcciones', icon: HiOutlineClipboardDocumentCheck, count: pendingCorrections },
      { label: 'Avisos legales', href: '/empresa/avisos-legales', icon: HiOutlineScale },
      { label: 'Bitácora', href: '/empresa/bitacora', icon: HiOutlineQueueList },
      { label: 'Notificaciones', href: '/empresa/notificaciones', icon: HiOutlineBell, count: unreadOwner },
    ],
  },
  {
    label: 'Tu empresa',
    items: [
      { label: 'Datos', href: '/empresa/datos', icon: HiOutlineBuildingOffice2 },
      { label: 'Mi plan', href: '/empresa/plan', icon: HiOutlineCreditCard },
      { label: 'Mi perfil', href: '/empresa/perfil', icon: HiOutlineUserCircle },
    ],
  },
];

export const ADMIN_NAV: TNavGroup[] = [
  {
    label: 'Administración',
    items: [
      { label: 'Empresas', href: '/admin/empresas', icon: HiOutlineBuildingOffice2 },
      { label: 'Invitaciones', href: '/admin/invitaciones', icon: HiOutlineLink },
      { label: 'Mi cuenta', href: '/admin/mi-cuenta', icon: HiOutlineUserCircle },
    ],
  },
];

export const WORKER_NAV: TNavItem[] = [
  { label: 'Hoy', href: '/trabajador', icon: HiOutlineClock },
  { label: 'Semana', href: '/trabajador/semana', icon: HiOutlineCalendarDays },
  { label: 'Historial', href: '/trabajador/historial', icon: HiOutlineBookOpen },
  { label: 'Correcciones', href: '/trabajador/correcciones', icon: HiOutlineClipboardDocumentCheck },
  { label: 'Perfil', href: '/trabajador/perfil', icon: HiOutlineUserCircle },
];

/** Sección del menú que corresponde a la ruta actual (la de href más largo que coincide). */
export const findNavItem = (groups: TNavGroup[], pathname: string) =>
  groups
    .flatMap((group) => group.items)
    .sort((a, b) => b.href.length - a.href.length)
    .find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
