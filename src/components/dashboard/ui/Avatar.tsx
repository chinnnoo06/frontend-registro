import { cn } from '@/utils/cn';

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
  sm: 'size-7 text-[0.625rem]',
  md: 'size-9 text-xs',
  lg: 'size-12 text-sm',
  xl: 'size-20 text-xl',
} as const;

const SHAPE = { circle: 'rounded-full', square: 'rounded-lg' } as const;

// Avatar como el de shadcn/ui: iniciales sobre el fondo «muted».
export const Avatar = ({ initials, src, alt = '', size = 'md', shape = 'circle', className = '' }: TAvatarProps) => {
  if (src) {
    return <img src={src} alt={alt} className={cn('shrink-0 object-cover', SIZE[size], SHAPE[shape], className)} />;
  }

  return (
    <span className={cn('grid shrink-0 place-items-center bg-muted font-medium text-foreground', SIZE[size], SHAPE[shape], className)} aria-hidden={!alt}>
      {initials}
    </span>
  );
};
