import { useState } from 'react';
import { Link } from 'react-router';
import { HiOutlineArrowRightStartOnRectangle, HiOutlineChevronUpDown } from 'react-icons/hi2';
import type { TSessionUser } from '@/types/navigation';
import { Avatar, AvatarFallback } from '../ui/shadcn/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';
import { SignOutDialog } from './SignOutDialog';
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

  const [signOutOpen, setSignOutOpen] = useState(false);

  return (
    <>
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
              <UserCard user={user} />
              <HiOutlineChevronUpDown className="ms-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg" side={isMobile ? 'bottom' : 'right'} align="end" sideOffset={4}>
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                <UserCard user={user} />
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {user.highlight && (
              <>
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <Link to={user.highlight.url}>
                      <user.highlight.icon />
                      {user.highlight.title}
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
              </>
            )}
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
            <DropdownMenuItem variant="destructive" onClick={() => setSignOutOpen(true)}>
              <HiOutlineArrowRightStartOnRectangle />
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
    <SignOutDialog open={signOutOpen} onOpenChange={setSignOutOpen} logoutUrl={user.logoutUrl} />
    </>
  );
};
