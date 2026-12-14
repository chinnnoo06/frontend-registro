import { useContext } from 'react';
import { SearchContext } from '@/utils/search/searchContext';

// Abre y cierra el buscador ⌘K del panel.
export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch debe usarse dentro de SearchProvider');
  return context;
};
