import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { TNavGroup } from '@/types/navigation';
import { isMacPlatform } from '@/utils/platform';
import { SearchContext } from '@/utils/search/searchContext';
import { CommandMenu } from './CommandMenu';

type TSearchProviderProps = {
  nav: TNavGroup[];
  /** Personas que se pueden buscar desde ⌘K (solo el panel del dueño). */
  people?: { name: string; detail: string; url: string }[];
  children: ReactNode;
};

// Buscador del panel: se abre con el botón de la barra superior, con ⌘K en Mac o con Ctrl+K en Windows y Linux.
export const SearchProvider = ({ nav, people, children }: TSearchProviderProps) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mac = isMacPlatform();
    const onKeyDown = (event: KeyboardEvent) => {
      const modifier = mac ? event.metaKey : event.ctrlKey;
      if (event.key.toLowerCase() === 'k' && modifier) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo(() => ({ open, setOpen }), [open]);

  return (
    <SearchContext.Provider value={value}>
      {children}
      <CommandMenu nav={nav} people={people} />
    </SearchContext.Provider>
  );
};
