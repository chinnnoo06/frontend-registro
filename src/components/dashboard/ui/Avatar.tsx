type TAvatarProps = {
  initials: string;
  /** Foto opcional; sin foto se muestran las iniciales. */
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  className?: string;
};

const SIZE = {
  sm: 'size-7 text-[0.625rem] lg:text-[0.625rem]',
  md: 'size-9 text-xs lg:text-xs',
  lg: 'size-12 text-sm lg:text-sm',
  xl: 'size-20 text-xl lg:text-xl',
} as const;

const SHAPE = { circle: 'rounded-full', square: 'rounded-lg' } as const;

// Tintes de la paleta, estables por iniciales.
const TINTS = [
  'bg-red-stamp/10 text-dark-red-stamp',
  'bg-active/10 text-active',
  'bg-alert/10 text-alert',
  'bg-ink/8 text-ink',
  'bg-bone text-lead',
];

export const Avatar = ({ initials, src, alt = '', size = 'md', shape = 'circle', className = '' }: TAvatarProps) => {
  const tint = TINTS[[...initials].reduce((sum, char) => sum + char.charCodeAt(0), 0) % TINTS.length];

  if (src) {
    return <img src={src} alt={alt} className={`shrink-0 object-cover ${SIZE[size]} ${SHAPE[shape]} ${className}`} />;
  }

  return (
    <span className={`grid shrink-0 place-items-center font-bold ${SIZE[size]} ${SHAPE[shape]} ${tint} ${className}`} aria-hidden={!alt}>
      {initials}
    </span>
  );
};
