import { HiOutlineBuildingOffice2, HiOutlineCalendarDays, HiOutlineCreditCard, HiOutlineKey, HiOutlineSwatch, HiOutlineUserCircle, HiOutlineWrench } from 'react-icons/hi2';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de ajustes del dueño, como el de Settings de la referencia.
export const OWNER_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Perfil', href: '/empresa/perfil', icon: <HiOutlineUserCircle size={18} /> },
  { title: 'Cuenta', href: '/empresa/perfil/cuenta', icon: <HiOutlineWrench size={18} /> },
  { title: 'Contraseña', href: '/empresa/perfil/contrasena', icon: <HiOutlineKey size={18} /> },
  { title: 'Apariencia', href: '/empresa/perfil/apariencia', icon: <HiOutlineSwatch size={18} /> },
  { title: 'Empresa', href: '/empresa/datos', icon: <HiOutlineBuildingOffice2 size={18} /> },
  { title: 'Semana laboral', href: '/empresa/datos/semana', icon: <HiOutlineCalendarDays size={18} /> },
  { title: 'Plan', href: '/empresa/plan', icon: <HiOutlineCreditCard size={18} /> },
];

export const OWNER_SETTINGS_TITLE = 'Ajustes';
export const OWNER_SETTINGS_DESCRIPTION = 'Administra tu perfil, tu empresa y tu plan.';
