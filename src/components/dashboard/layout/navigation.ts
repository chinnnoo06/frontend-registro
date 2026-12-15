import { HiOutlineBell, HiOutlineBookOpen, HiOutlineBuildingOffice2, HiOutlineCalendarDays, HiOutlineClipboardDocumentCheck, HiOutlineClipboardDocumentList, HiOutlineClock, HiOutlineCog6Tooth, HiOutlineCreditCard, HiOutlineDocumentArrowDown, HiOutlineKey, HiOutlineLink, HiOutlineScale, HiOutlineSquares2X2, HiOutlineSwatch, HiOutlineUser, HiOutlineUserCircle, HiOutlineUsers, HiOutlineWallet, HiOutlineWrench } from 'react-icons/hi2';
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
      { title: 'Inicio', url: '/empresa/inicio', icon: HiOutlineSquares2X2 },
      { title: 'Trabajadores', url: '/empresa/trabajadores', icon: HiOutlineUsers },
      { title: 'Corte semanal', url: '/empresa/corte-semanal', icon: HiOutlineWallet },
      { title: 'Correcciones', url: '/empresa/correcciones', icon: HiOutlineClipboardDocumentCheck, badge: pendingCorrections ? String(pendingCorrections) : undefined },
      { title: 'Reportes', url: '/empresa/reportes', icon: HiOutlineDocumentArrowDown },
      { title: 'Avisos legales', url: '/empresa/avisos-legales', icon: HiOutlineScale },
      { title: 'Bitácora', url: '/empresa/bitacora', icon: HiOutlineBookOpen },
      { title: 'Notificaciones', url: '/empresa/notificaciones', icon: HiOutlineBell, badge: ownerUnread ? String(ownerUnread) : undefined },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Ajustes',
        url: '/empresa/perfil',
        icon: HiOutlineCog6Tooth,
        items: [
          { title: 'Perfil', url: '/empresa/perfil', icon: HiOutlineUserCircle },
          { title: 'Cuenta', url: '/empresa/perfil/cuenta', icon: HiOutlineWrench },
          { title: 'Contraseña', url: '/empresa/perfil/contrasena', icon: HiOutlineKey },
          { title: 'Apariencia', url: '/empresa/perfil/apariencia', icon: HiOutlineSwatch },
          { title: 'Empresa', url: '/empresa/datos', icon: HiOutlineBuildingOffice2 },
          { title: 'Semana laboral', url: '/empresa/datos/semana', icon: HiOutlineCalendarDays },
          { title: 'Plan', url: '/empresa/plan', icon: HiOutlineCreditCard },
        ],
      },
    ],
  },
];

export const ADMIN_NAV: TNavGroup[] = [
  {
    title: 'Administración',
    items: [
      { title: 'Empresas', url: '/admin/empresas', icon: HiOutlineBuildingOffice2 },
      { title: 'Invitaciones', url: '/admin/invitaciones', icon: HiOutlineLink },
    ],
  },
  {
    title: 'Otros',
    items: [
      {
        title: 'Mi cuenta',
        url: '/admin/mi-cuenta',
        icon: HiOutlineCog6Tooth,
        items: [
          { title: 'Cuenta', url: '/admin/mi-cuenta', icon: HiOutlineUserCircle },
          { title: 'Contraseña', url: '/admin/mi-cuenta/contrasena', icon: HiOutlineKey },
          { title: 'Apariencia', url: '/admin/mi-cuenta/apariencia', icon: HiOutlineSwatch },
        ],
      },
    ],
  },
];

export const WORKER_NAV: TNavGroup[] = [
  {
    title: 'Mi jornada',
    items: [
      { title: 'Hoy', url: '/trabajador', icon: HiOutlineClock },
      { title: 'Semana', url: '/trabajador/semana', icon: HiOutlineCalendarDays },
      { title: 'Historial', url: '/trabajador/historial', icon: HiOutlineClock },
      { title: 'Correcciones', url: '/trabajador/correcciones', icon: HiOutlineClipboardDocumentList },
      { title: 'Notificaciones', url: '/trabajador/notificaciones', icon: HiOutlineBell, badge: workerUnread ? String(workerUnread) : undefined },
      { title: 'Perfil', url: '/trabajador/perfil', icon: HiOutlineUser },
    ],
  },
];

/** Encuentra el título de la sección actual (para el buscador y los títulos de la pestaña). */
export const findNavItem = (groups: TNavGroup[], pathname: string) =>
  groups
    .flatMap((group) => group.items.flatMap((item) => (item.items ? item.items.map((sub) => ({ ...item, ...sub, icon: sub.icon ?? item.icon, items: undefined })) : [item])))
    .sort((a, b) => b.url.length - a.url.length)
    .find((item) => pathname === item.url || pathname.startsWith(`${item.url}/`));
