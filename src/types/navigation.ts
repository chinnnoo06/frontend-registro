import type { ElementType } from 'react';

// Navegación de los paneles (barra lateral, menú inferior del trabajador y buscador ⌘K).

export type TNavLink = {
  title: string;
  url: string;
  icon: ElementType;
  badge?: string;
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
  links?: { title: string; url: string }[];
};

/** Persona con sesión (pie de la barra lateral y menú del perfil). */
export type TSessionUser = {
  name: string;
  email: string;
  initials: string;
  links: { title: string; url: string; icon: ElementType }[];
  logoutUrl: string;
};
