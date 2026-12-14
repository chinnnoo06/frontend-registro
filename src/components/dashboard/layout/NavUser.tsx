import { Link } from 'react-router';
import { ChevronsUpDown, LogOut } from 'lucide-react';
import type { TSessionUser } from '@/types/navigation';
import { Avatar, AvatarFallback } from '../ui/shadcn/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '../ui/shadcn/sidebar';

type TNavUserProps = {
  user: TSessionUser;
};

const UserCard = ({ user }: TNavUserProps) => (
  <>
    <Avatar className="h-8 w-8 rounded-lg">
      <AvatarFallback className="rounded-lg">{user.initials}</AvatarFallback>
    </Avatar>
    <div className="grid flex-1 text-start text-sm leading-tight">
      <span className="truncate font-semibold">{user.name}</span>
      <span className="truncate text-xs">{user.email}</span>
    </div>
  </>
);

// Persona con sesión, al pie de la barra lateral.
export const NavUser = ({ user }: TNavUserProps) => {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
              <UserCard user={user} />
              <ChevronsUpDown className="ms-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg" side={isMobile ? 'bottom' : 'right'} align="end" sideOffset={4}>
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                <UserCard user={user} />
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {user.links.map((link) => (
                <DropdownMenuItem key={link.url} asChild>
                  <Link to={link.url}>
                    <link.icon />
                    {link.title}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to={user.logoutUrl}>
                <LogOut />
                Cerrar sesión
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};
