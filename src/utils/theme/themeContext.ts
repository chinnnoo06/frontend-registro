import { createContext } from 'react';
import type { TThemeContext } from '@/types/theme';

export const THEME_STORAGE_KEY = 'jormenda-theme';

export const ThemeContext = createContext<TThemeContext>({
  theme: 'system',
  resolvedTheme: 'light',
  setTheme: () => undefined,
});
