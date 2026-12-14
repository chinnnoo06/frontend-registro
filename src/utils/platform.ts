// Detecta si el equipo es una Mac para el atajo del buscador (⌘K en Mac, Ctrl K en Windows y Linux).
type TNavigatorWithUAData = Navigator & { userAgentData?: { platform?: string } };

export const isMacPlatform = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const platform = (navigator as TNavigatorWithUAData).userAgentData?.platform || navigator.platform || '';
  return /mac|iphone|ipad|ipod/i.test(platform);
};
