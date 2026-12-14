import { Link, useLocation } from 'react-router';
import type { TNavGroup, TNavLink } from '@/types/navigation';
import { Badge } from '../ui/shadcn/badge';
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '../ui/shadcn/sidebar';

type TNavGroupProps = TNavGroup & {
  /** URL que solo se marca activa si coincide exacta (p. ej. /trabajador). */
  exactUrls?: string[];
};

const isActive = (pathname: string, item: TNavLink, exact: boolean) =>
  pathname === item.url || (!exact && pathname.startsWith(`${item.url}/`));

// Grupo de enlaces de la barra lateral. Plegada, cada enlace muestra su nombre en un tooltip.
export const NavGroup = ({ title, items, exactUrls = [] }: TNavGroupProps) => {
  const { pathname } = useLocation();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.url}>
            <SidebarMenuButton asChild isActive={isActive(pathname, item, exactUrls.includes(item.url))} tooltip={item.title}>
              <Link to={item.url} onClick={() => setOpenMobile(false)}>
                <item.icon />
                <span>{item.title}</span>
                {item.badge && <Badge className="rounded-full px-1 py-0 text-xs">{item.badge}</Badge>}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};
