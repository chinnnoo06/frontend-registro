// Animaciones del dashboard (clases de tw-animate-css). Rápidas (150–300 ms) y se apagan con
// «reducir movimiento» del sistema (motion-reduce:animate-none).

/** Entrada de una página o bloque: aparece y sube 8 px. */
export const FADE_UP = 'animate-in fade-in-0 slide-in-from-bottom-2 duration-300 ease-out fill-mode-both motion-reduce:animate-none';

/** Solo aparece (contenido de pestañas, avisos). */
export const FADE_IN = 'animate-in fade-in-0 duration-200 ease-out fill-mode-both motion-reduce:animate-none';

/** Retraso escalonado para tarjetas en fila (índice 0, 1, 2…). */
export const stagger = (index: number) => ({ animationDelay: `${index * 50}ms` });
