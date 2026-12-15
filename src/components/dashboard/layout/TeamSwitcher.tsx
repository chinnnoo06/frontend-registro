import { Link } from 'react-router';
import { HiOutlineChevronUpDown } from 'react-icons/hi2';
import type { TSidebarContext } from '@/types/navigation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '../ui/shadcn/sidebar';
import { Logo } from './Logo';

type TTeamSwitcherProps = {
  context: TSidebarContext;
};

// Tarjeta de arriba de la barra lateral: la empresa (o el panel) en la que se trabaja.
export const TeamSwitcher = ({ context }: TTeamSwitcherProps) => {
  const { isMobile } = useSidebar();

  const card = (
    <>
      {/* shrink-0: con la barra plegada el botón mide 32 px y el logo no debe encogerse. */}
      <div className="flex aspect-square size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
        {context.brand ? (
          <Logo variant="isotype" version="color" className="size-8" />
        ) : context.logo ? (
          <img src={context.logo} alt="" className="size-8 object-cover" />
        ) : (
          <span aria-hidden>{context.initials}</span>
        )}
      </div>
      <div className="grid flex-1 text-start text-sm leading-tight">
        <span className="truncate font-semibold">{context.name}</span>
        <span className="truncate text-xs text-muted-foreground">{context.detail}</span>
      </div>
    </>
  );

  if (!context.links?.length) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" tooltip={context.name} className="cursor-default">
            {card}
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" tooltip={context.name} className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
              {card}
              <HiOutlineChevronUpDown className="ms-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg" align="start" side={isMobile ? 'bottom' : 'right'} sideOffset={4}>
            <DropdownMenuLabel className="text-xs text-muted-foreground">{context.name}</DropdownMenuLabel>
            {context.links.map((link) => (
              <DropdownMenuItem key={link.url} asChild className="gap-2 p-2">
                <Link to={link.url}>{link.title}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
