import { Building2, CalendarDays, CreditCard, KeyRound, Palette, UserCog, Wrench } from 'lucide-react';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de ajustes del dueño, como el de Settings de la referencia.
export const OWNER_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Perfil', href: '/empresa/perfil', icon: <UserCog size={18} /> },
  { title: 'Cuenta', href: '/empresa/perfil/cuenta', icon: <Wrench size={18} /> },
  { title: 'Contraseña', href: '/empresa/perfil/contrasena', icon: <KeyRound size={18} /> },
  { title: 'Apariencia', href: '/empresa/perfil/apariencia', icon: <Palette size={18} /> },
  { title: 'Empresa', href: '/empresa/datos', icon: <Building2 size={18} /> },
  { title: 'Semana laboral', href: '/empresa/datos/semana', icon: <CalendarDays size={18} /> },
  { title: 'Plan', href: '/empresa/plan', icon: <CreditCard size={18} /> },
];

export const OWNER_SETTINGS_TITLE = 'Ajustes';
export const OWNER_SETTINGS_DESCRIPTION = 'Administra tu perfil, tu empresa y tu plan.';
