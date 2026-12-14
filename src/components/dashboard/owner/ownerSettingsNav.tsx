import { Building2, CreditCard, UserCog } from 'lucide-react';
import type { TSettingsNavItem } from '../settings/SettingsNav';

// Menú de ajustes del dueño (mismas rutas de siempre).
export const OWNER_SETTINGS_NAV: TSettingsNavItem[] = [
  { title: 'Mi perfil', href: '/empresa/perfil', icon: <UserCog /> },
  { title: 'Datos de la empresa', href: '/empresa/datos', icon: <Building2 /> },
  { title: 'Mi plan', href: '/empresa/plan', icon: <CreditCard /> },
];
