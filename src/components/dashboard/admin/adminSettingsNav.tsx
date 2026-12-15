import { HiOutlineKey, HiOutlineSwatch, HiOutlineUserCircle } from 'react-icons/hi2';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de «Mi cuenta» del administrador.
export const ADMIN_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Cuenta', href: '/admin/mi-cuenta', icon: <HiOutlineUserCircle size={18} /> },
  { title: 'Contraseña', href: '/admin/mi-cuenta/contrasena', icon: <HiOutlineKey size={18} /> },
  { title: 'Apariencia', href: '/admin/mi-cuenta/apariencia', icon: <HiOutlineSwatch size={18} /> },
];
