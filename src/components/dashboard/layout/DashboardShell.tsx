import type { ReactNode } from 'react';
import type { TNavGroup, TSessionUser, TSidebarContext } from '@/types/navigation';
import { cn } from '@/utils/cn';
import { getCookie } from '@/utils/cookies';
import { SidebarInset, SidebarProvider } from '../ui/shadcn/sidebar';
import { AppSidebar } from './AppSidebar';
import { Header } from './Header';
import { ProfileDropdown } from './ProfileDropdown';
import { Search } from './Search';
import { SearchProvider } from './SearchProvider';
import { ThemeSwitch } from './ThemeSwitch';

type TDashboardShellProps = {
  nav: TNavGroup[];
  context: TSidebarContext;
  user: TSessionUser;
  people?: { name: string; detail: string; url: string }[];
  exactUrls?: string[];
  sidebarFooter?: ReactNode;
  /** Va entre la barra superior y el contenido (p. ej. el aviso del servicio). */
  banner?: ReactNode;
  /** Barra inferior para celular (app del trabajador). */
  bottomNav?: ReactNode;
  children: ReactNode;
};

// Armazón común de los paneles (dueño, trabajador y administrador), igual al de la referencia.
export const DashboardShell = ({ nav, context, user, people, exactUrls, sidebarFooter, banner, bottomNav, children }: TDashboardShellProps) => {
  const defaultOpen = getCookie('sidebar_state') !== 'false';

  return (
    <SearchProvider nav={nav} people={people}>
      <SidebarProvider defaultOpen={defaultOpen}>
        <a href="#content" className="fixed start-44 z-999 -translate-y-52 bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground opacity-95 transition focus:translate-y-3 focus:transform">
          Ir al contenido
        </a>
        <AppSidebar nav={nav} context={context} user={user} exactUrls={exactUrls} footer={sidebarFooter} />
        <SidebarInset className={cn('@container/content', bottomNav && 'max-md:pb-20')}>
          <Header fixed hideTriggerOnMobile={Boolean(bottomNav)}>
            <Search className="me-auto" placeholder="Buscar" />
            <ThemeSwitch />
            <ProfileDropdown user={user} />
          </Header>
          {banner}
          {children}
        </SidebarInset>
        {bottomNav}
      </SidebarProvider>
    </SearchProvider>
  );
};
