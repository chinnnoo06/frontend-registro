import { KeyRound, Palette, UserCog } from 'lucide-react';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de «Mi cuenta» del administrador.
export const ADMIN_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Cuenta', href: '/admin/mi-cuenta', icon: <UserCog size={18} /> },
  { title: 'Contraseña', href: '/admin/mi-cuenta/contrasena', icon: <KeyRound size={18} /> },
  { title: 'Apariencia', href: '/admin/mi-cuenta/apariencia', icon: <Palette size={18} /> },
];
