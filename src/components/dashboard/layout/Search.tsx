import { useState, type ComponentProps } from 'react';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { useSearch } from '@/hooks/useSearch';
import { cn } from '@/utils/cn';
import { isMacPlatform } from '@/utils/platform';
import { Button } from '../ui/shadcn/button';

type TSearchProps = ComponentProps<'button'> & {
  placeholder?: string;
};

// Botón de la barra superior que abre el buscador. El atajo se muestra según el equipo (⌘K o Ctrl K)
// y se oculta en pantallas táctiles, donde se abre tocando el campo (o la lupa en celular).
export const Search = ({ className = '', placeholder = 'Buscar', ...props }: TSearchProps) => {
  const { setOpen } = useSearch();
  const [mac] = useState(isMacPlatform);

  return (
    <>
      <Button {...props} variant="ghost" size="icon" className="me-auto sm:hidden" aria-label={placeholder} onClick={() => setOpen(true)}>
        <HiOutlineMagnifyingGlass className="size-5" aria-hidden />
      </Button>
      <Button
        {...props}
        variant="outline"
        className={cn(
          'group relative hidden h-8 flex-1 justify-start rounded-md bg-muted/25 text-sm font-normal text-muted-foreground shadow-none hover:bg-accent sm:flex sm:w-40 sm:pe-14 md:flex-none lg:w-52 xl:w-64 [@media(pointer:coarse)]:pe-3',
          className,
        )}
        aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}
        onClick={() => setOpen(true)}
      >
        <HiOutlineMagnifyingGlass aria-hidden="true" className="absolute inset-s-1.5 top-1/2 -translate-y-1/2" size={16} />
        <span className="ms-4 truncate">{placeholder}</span>
        <kbd className="pointer-events-none absolute inset-e-[0.3rem] top-[0.3rem] flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium select-none group-hover:bg-accent [@media(pointer:coarse)]:hidden">
          {mac ? (
            <>
              <span className="text-xs">⌘</span>K
            </>
          ) : (
            'Ctrl K'
          )}
        </kbd>
      </Button>
    </>
  );
};
