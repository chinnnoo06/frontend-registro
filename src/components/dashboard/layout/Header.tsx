import { useEffect, useState, type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { Separator } from '../ui/shadcn/separator';
import { SidebarTrigger } from '../ui/shadcn/sidebar';

type THeaderProps = HTMLAttributes<HTMLElement> & {
  fixed?: boolean;
  /** Oculta el botón de la barra lateral en celular (la app del trabajador usa la barra inferior). */
  hideTriggerOnMobile?: boolean;
};

// Barra superior de los paneles: botón de la barra lateral y lo que reciba (buscador, tema, perfil).
export const Header = ({ className, fixed, hideTriggerOnMobile = false, children, ...props }: THeaderProps) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(document.body.scrollTop || document.documentElement.scrollTop);
    document.addEventListener('scroll', onScroll, { passive: true });
    return () => document.removeEventListener('scroll', onScroll);
  }, []);

  const scrolled = offset > 10 && fixed;

  return (
    <header className={cn('z-50 h-16', fixed && 'header-fixed peer/header sticky top-0 w-[inherit]', className)} {...props}>
      <div
        className={cn(
          'relative flex h-full items-center gap-3 p-4 sm:gap-4',
          scrolled && 'after:absolute after:inset-0 after:-z-10 after:border-b after:bg-background/80 after:backdrop-blur-lg',
        )}
      >
        <div className={cn('flex items-center gap-3 sm:gap-4', hideTriggerOnMobile && 'max-md:hidden')}>
          <SidebarTrigger variant="outline" className="max-md:scale-125" />
          <Separator orientation="vertical" className="h-6" />
        </div>
        {children}
      </div>
    </header>
  );
};
