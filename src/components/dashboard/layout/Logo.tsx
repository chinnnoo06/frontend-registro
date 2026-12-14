import lockupColor from '@/assets/media/jormenda-lockup-color.svg';
import lockupNegative from '@/assets/media/jormenda-lockup-negativo.svg';
import isotypeColor from '@/assets/media/jormenda-isotipo-color.svg';
import isotypeNegative from '@/assets/media/jormenda-isotipo-negativo.svg';

type TLogoProps = {
  /** lockup = isotipo + nombre; isotype = solo el cuadro con la j. */
  variant?: 'lockup' | 'isotype';
  /** auto: color en tema claro y negativo en oscuro; color sobre claro; negative sobre rojo u oscuro. */
  version?: 'auto' | 'color' | 'negative';
  className?: string;
};

const SOURCES = {
  lockup: { color: lockupColor, negative: lockupNegative },
  isotype: { color: isotypeColor, negative: isotypeNegative },
} as const;

const SIZE = { lockup: 'h-8 w-auto', isotype: 'size-8' } as const;

// El logo siempre va como archivo, nunca rearmado con la fuente (manual de identidad).
export const Logo = ({ variant = 'lockup', version = 'auto', className = '' }: TLogoProps) => {
  if (version !== 'auto') return <img src={SOURCES[variant][version]} alt="Jormenda" className={`${SIZE[variant]} ${className}`} />;

  return (
    <>
      <img src={SOURCES[variant].color} alt="Jormenda" className={`${SIZE[variant]} dark:hidden ${className}`} />
      <img src={SOURCES[variant].negative} alt="" aria-hidden className={`${SIZE[variant]} hidden dark:block ${className}`} />
    </>
  );
};
