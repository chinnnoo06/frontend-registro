import { useEffect } from 'react';

// El dashboard usa Fira Sans (manual de identidad). Se pone en <body> para que también la tomen
// los menús, diálogos y avisos que Radix y sonner montan fuera del layout.
export const useDashboardFont = () => {
  useEffect(() => {
    document.body.classList.add('font-fira');
    return () => document.body.classList.remove('font-fira');
  }, []);
};
