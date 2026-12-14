import type { ReactNode } from 'react';
import type { TNavGroup, TSessionUser, TSidebarContext } from '@/types/navigation';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from '../ui/shadcn/sidebar';
import { NavGroup } from './NavGroup';
import { NavUser } from './NavUser';
import { TeamSwitcher } from './TeamSwitcher';

type TAppSidebarProps = {
  nav: TNavGroup[];
  context: TSidebarContext;
  user: TSessionUser;
  exactUrls?: string[];
  /** Algo arriba de la persona (p. ej. la tarjeta del plan). */
  footer?: ReactNode;
};

// Barra lateral de los paneles: se pliega a iconos y recuerda cómo la dejaste.
export const AppSidebar = ({ nav, context, user, exactUrls, footer }: TAppSidebarProps) => (
  <Sidebar collapsible="icon" variant="inset">
    <SidebarHeader>
      <TeamSwitcher context={context} />
    </SidebarHeader>
    <SidebarContent>
      {nav.map((group) => (
        <NavGroup key={group.title} {...group} exactUrls={exactUrls} />
      ))}
    </SidebarContent>
    <SidebarFooter>
      {footer}
      <NavUser user={user} />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
);
