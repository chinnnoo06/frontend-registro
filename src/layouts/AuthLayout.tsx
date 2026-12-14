import { Link, Outlet, useLocation } from 'react-router';
import { HiOutlineQuestionMarkCircle } from 'react-icons/hi2';
import { AuthBrandPanel } from '@/components/dashboard/auth/AuthBrandPanel';
import { AuthFooter } from '@/components/dashboard/auth/AuthFooter';
import { Logo } from '@/components/dashboard/layout/Logo';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';

// Pantallas de acceso y de estado de la empresa: formulario a la izquierda y panel de marca a la derecha (en celular, solo el formulario).
// Las rutas con formularios largos (registro, empresa rechazada) usan una columna más ancha.
const WIDE_ROUTES = ['/registro', '/empresa/rechazada'];

export const AuthLayout = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const isWide = WIDE_ROUTES.includes(pathname);

  return (
    <div className={`grid min-h-dvh bg-card font-fira text-foreground ${isWide ? 'lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]'}`}>
      <div className="flex min-h-dvh flex-col px-5 py-5 sm:px-10 xl:px-15">
        <header className="flex items-center justify-between gap-5">
          <Link to={isAdmin ? '/admin/iniciar-sesion' : '/iniciar-sesion'} aria-label="Jormenda, iniciar sesión">
            <Logo />
          </Link>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2.5 rounded-lg border border-border px-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-paper"
          >
            <HiOutlineQuestionMarkCircle className="size-4 text-muted-foreground" aria-hidden />
            Ayuda
          </a>
        </header>

        <main className={`mx-auto flex w-full flex-1 flex-col justify-center py-10 ${isWide ? 'max-w-[34rem]' : 'max-w-[25rem]'}`}>
          <Outlet />
        </main>

        <AuthFooter />
      </div>

      <AuthBrandPanel />
      <PreviewMenu />
    </div>
  );
};
