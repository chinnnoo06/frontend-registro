import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { cn } from '@/utils/cn';
import { buttonVariants } from '../ui/shadcn/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/shadcn/select';

export type TSettingsNavItem = { title: string; href: string; icon: ReactNode };

type TSettingsNavProps = {
  items: TSettingsNavItem[];
};

// Menú lateral de Ajustes (en celular, una lista desplegable), como en la referencia.
export const SettingsNav = ({ items }: TSettingsNavProps) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <div className="p-1 md:hidden">
        <Select value={pathname} onValueChange={(value) => navigate(value)}>
          <SelectTrigger className="h-12 w-full sm:w-56">
            <SelectValue placeholder="Sección" />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.href} value={item.href}>
                <div className="flex gap-x-4 px-2 py-1 [&_svg]:size-4.5">
                  {item.icon}
                  <span>{item.title}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <nav className="hidden gap-2 py-1 md:flex lg:flex-col lg:gap-1">
        {items.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(buttonVariants({ variant: 'ghost' }), pathname === item.href ? 'bg-muted hover:bg-accent' : 'hover:bg-accent hover:underline', 'justify-start')}
          >
            <span className="me-2 [&_svg]:size-4.5">{item.icon}</span>
            {item.title}
          </Link>
        ))}
      </nav>
    </>
  );
};
