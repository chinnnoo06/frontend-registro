/** Tema que elige la persona; «system» sigue al sistema operativo. */
export type TTheme = 'light' | 'dark' | 'system';

export type TThemeContext = {
  theme: TTheme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: TTheme) => void;
};
