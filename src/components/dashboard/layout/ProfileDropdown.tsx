import { useState } from 'react';
import { Link } from 'react-router';
import type { TSessionUser } from '@/types/navigation';
import { Avatar, AvatarFallback } from '../ui/shadcn/avatar';
import { Button } from '../ui/shadcn/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';
import { SignOutDialog } from './SignOutDialog';

type TProfileDropdownProps = {
  user: TSessionUser;
};

// Menú del perfil en la barra superior (ProfileDropdown de la referencia).
export const ProfileDropdown = ({ user }: TProfileDropdownProps) => {
  const [signOutOpen, setSignOutOpen] = useState(false);

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
            <span className="sr-only">Abrir menú de {user.name}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-1.5">
              <p className="text-sm leading-none font-medium">{user.name}</p>
              <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {user.links.map((link) => (
              <DropdownMenuItem key={link.url} asChild>
                <Link to={link.url}>{link.title}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setSignOutOpen(true)}>
            Cerrar sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <SignOutDialog open={signOutOpen} onOpenChange={setSignOutOpen} logoutUrl={user.logoutUrl} />
    </>
  );
};
