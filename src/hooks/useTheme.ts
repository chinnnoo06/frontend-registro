import { useContext } from 'react';
import { ThemeContext } from '@/utils/theme/themeContext';

// Tema actual (claro, oscuro o del sistema) y cómo cambiarlo.
export const useTheme = () => useContext(ThemeContext);
