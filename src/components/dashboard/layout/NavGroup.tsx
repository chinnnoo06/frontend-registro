import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { HiOutlineChevronRight } from 'react-icons/hi2';
import type { TNavGroup, TNavLink } from '@/types/navigation';
import { Badge } from '../ui/shadcn/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/shadcn/collapsible';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '../ui/shadcn/sidebar';

type TNavGroupProps = TNavGroup & {
  /** URL que solo se marca activa si coincide exacta (p. ej. /trabajador). */
  exactUrls?: string[];
};

const isLinkActive = (pathname: string, url: string, exact: boolean) => pathname === url || (!exact && pathname.startsWith(`${url}/`));

const NavBadge = ({ children }: { children: ReactNode }) => <Badge className="rounded-full px-1 py-0 text-xs">{children}</Badge>;

// Grupo de enlaces de la barra lateral (NavGroup de la referencia). Plegada, cada enlace muestra su nombre
// en un tooltip y los grupos con subenlaces se abren como menú a la derecha.
export const NavGroup = ({ title, items, exactUrls = [] }: TNavGroupProps) => {
  const { pathname } = useLocation();
  const { state, isMobile, setOpenMobile } = useSidebar();

  const renderLink = (item: TNavLink) => (
    <SidebarMenuItem key={item.url}>
      <SidebarMenuButton asChild isActive={isLinkActive(pathname, item.url, exactUrls.includes(item.url))} tooltip={item.title}>
        <Link to={item.url} onClick={() => setOpenMobile(false)}>
          <item.icon />
          <span>{item.title}</span>
          {item.badge && <NavBadge>{item.badge}</NavBadge>}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );

  const renderGroup = (item: TNavLink & { items: NonNullable<TNavLink['items']> }) => {
    const subActive = (url: string) => pathname === url;
    const active = item.items.some((sub) => subActive(sub.url));

    if (state === 'collapsed' && !isMobile) {
      return (
        <SidebarMenuItem key={item.title}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton tooltip={item.title} isActive={active}>
                <item.icon />
                <span>{item.title}</span>
                <HiOutlineChevronRight className="ms-auto" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" sideOffset={4}>
              <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {item.items.map((sub) => (
                <DropdownMenuItem key={sub.url} asChild>
                  <Link to={sub.url} className={subActive(sub.url) ? 'bg-secondary' : ''}>
                    {sub.icon && <sub.icon />}
                    <span className="max-w-52 text-wrap">{sub.title}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      );
    }

    return (
      <Collapsible key={item.title} asChild defaultOpen={active} className="group/collapsible">
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton tooltip={item.title}>
              <item.icon />
              <span>{item.title}</span>
              <HiOutlineChevronRight className="ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent className="CollapsibleContent">
            <SidebarMenuSub>
              {item.items.map((sub) => (
                <SidebarMenuSubItem key={sub.url}>
                  <SidebarMenuSubButton asChild isActive={subActive(sub.url)}>
                    <Link to={sub.url} onClick={() => setOpenMobile(false)}>
                      {sub.icon && <sub.icon />}
                      <span>{sub.title}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    );
  };

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>{items.map((item) => (item.items ? renderGroup({ ...item, items: item.items }) : renderLink(item)))}</SidebarMenu>
    </SidebarGroup>
  );
};
