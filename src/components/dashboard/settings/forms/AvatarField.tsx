import { useEffect, useRef, useState } from 'react';
import { HiOutlineArrowPath } from 'react-icons/hi2';
import { toast } from 'sonner';
import { cn } from '@/utils/cn';
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/shadcn/avatar';
import { Button } from '../../ui/shadcn/button';
import { Label } from '../../ui/shadcn/label';

type TAvatarFieldProps = {
  label: string;
  initials: string;
  description: string;
  /** Cuadrado para logos; redondo para fotos. */
  square?: boolean;
  disabled?: boolean;
};

// Foto o logo: vista previa, «Cambiar» y «Quitar», con la misma jerarquía que los demás campos.
export const AvatarField = ({ label, initials, description, square = false, disabled = false }: TAvatarFieldProps) => {
  const input = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string>();
  // Subida de ejemplo: barra determinada (0–100 %) porque tarda más de 1 s y se conoce el tamaño.
  const [progress, setProgress] = useState<number | null>(null);
  const [pendingSrc, setPendingSrc] = useState<string>();

  useEffect(() => {
    if (progress === null) return;
    if (progress >= 100) {
      const done = window.setTimeout(() => {
        setSrc(pendingSrc);
        setProgress(null);
        toast.success(`Subimos ${square ? 'el logo' : 'la foto'}`);
      }, 250);
      return () => window.clearTimeout(done);
    }
    const tick = window.setTimeout(() => setProgress((value) => Math.min(100, (value ?? 0) + 12)), 120);
    return () => window.clearTimeout(tick);
  }, [progress, pendingSrc, square]);

  const uploading = progress !== null;

  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar className={cn('size-16 transition-opacity', square && 'rounded-lg', uploading && 'opacity-40')}>
            {src && <AvatarImage src={src} alt="" />}
            <AvatarFallback className={cn('text-lg', square && 'rounded-lg')}>{initials}</AvatarFallback>
          </Avatar>
          {uploading && <HiOutlineArrowPath className="absolute inset-0 m-auto size-5 animate-spin text-foreground motion-reduce:animate-none" aria-hidden />}
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" disabled={disabled || uploading} onClick={() => input.current?.click()}>
            {uploading ? 'Subiendo…' : 'Cambiar'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled || !src || uploading}
            onClick={() => {
              setSrc(undefined);
              toast.success(`Quitamos ${square ? 'el logo' : 'la foto'}`);
            }}
          >
            Quitar
          </Button>
        </div>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            if (file.size > 2 * 1024 * 1024) {
              toast.warning('La imagen pesa más de 2 MB', { description: 'Elige una más ligera.' });
              return;
            }
            setPendingSrc(URL.createObjectURL(file));
            setProgress(0);
            event.target.value = '';
          }}
        />
      </div>
      {uploading ? (
        <div className="grid max-w-xs gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Subiendo ${square ? 'el logo' : 'la foto'}`}>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
          </div>
          <p className="cifra text-xs text-muted-foreground">Subiendo… {progress} %</p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
};
