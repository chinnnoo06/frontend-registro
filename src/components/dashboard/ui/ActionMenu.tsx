import type { ReactNode } from 'react';
import { HiOutlineEllipsisHorizontal } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { Button } from './shadcn/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger } from './shadcn/dropdown-menu';

type TActionMenuItem = {
  label: string;
  icon?: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  tone?: 'default' | 'danger';
};

type TActionMenuProps = {
  label: string;
  items: TActionMenuItem[];
};

// Menú de acciones de una fila (los tres puntos), como el de la tabla de usuarios de la referencia.
export const ActionMenu = ({ label, items }: TActionMenuProps) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
        <HiOutlineEllipsisHorizontal className="h-4 w-4" />
        <span className="sr-only">{label}</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-56">
      {items.map((item) => (
        <DropdownMenuItem key={item.label} disabled={item.disabled} onClick={item.onSelect} className={cn(item.tone === 'danger' && 'text-alert! [&_svg]:text-alert!')}>
          {item.label}
          {item.icon && <DropdownMenuShortcut className="[&_svg]:size-4">{item.icon}</DropdownMenuShortcut>}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
