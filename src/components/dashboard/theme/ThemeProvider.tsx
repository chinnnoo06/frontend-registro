import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { TTheme } from '@/types/theme';
import { THEME_STORAGE_KEY, ThemeContext } from '@/utils/theme/themeContext';

type TThemeProviderProps = {
  children: ReactNode;
};

const DARK_QUERY = '(prefers-color-scheme: dark)';

const subscribe = (callback: () => void) => {
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};

const readStoredTheme = (): TTheme => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'system';
};

// Claro, oscuro o el del sistema. Se guarda en el navegador y pone la clase `dark` en <html>.
export const ThemeProvider = ({ children }: TThemeProviderProps) => {
  const [theme, setTheme] = useState<TTheme>(readStoredTheme);
  const systemDark = useSyncExternalStore(subscribe, () => window.matchMedia(DARK_QUERY).matches);
  const resolvedTheme = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    document.documentElement.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme: (next: TTheme) => {
        if (next === 'system') localStorage.removeItem(THEME_STORAGE_KEY);
        else localStorage.setItem(THEME_STORAGE_KEY, next);
        setTheme(next);
      },
    }),
    [theme, resolvedTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
