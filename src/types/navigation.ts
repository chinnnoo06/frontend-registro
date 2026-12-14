import type { ElementType } from 'react';

// Navegación de los paneles (barra lateral, menú inferior del trabajador y buscador ⌘K).

export type TNavLink = {
  title: string;
  url: string;
  icon: ElementType;
  badge?: string;
  /** Con subenlaces se muestra como grupo desplegable (como «Settings» en la referencia). */
  items?: { title: string; url: string; icon?: ElementType }[];
};

export type TNavGroup = {
  title: string;
  items: TNavLink[];
};

/** Lo que muestra la tarjeta de arriba de la barra lateral (empresa o panel). */
export type TSidebarContext = {
  name: string;
  detail: string;
  initials: string;
  /** Logo de la empresa (si subió uno); sin logo se muestran sus iniciales. */
  logo?: string;
  /** Panel de Jormenda (admin): muestra el isotipo. */
  brand?: boolean;
  links?: { title: string; url: string }[];
};

/** Persona con sesión (pie de la barra lateral y menú del perfil). */
export type TSessionUser = {
  name: string;
  email: string;
  initials: string;
  /** Primer grupo del menú (en la referencia, «Upgrade to Pro»). */
  highlight?: { title: string; url: string; icon: ElementType };
  links: { title: string; url: string; icon: ElementType }[];
  logoutUrl: string;
};
