import { useRef, useState } from 'react';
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

  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-4">
        <Avatar className={cn('size-16', square && 'rounded-lg')}>
          {src && <AvatarImage src={src} alt="" />}
          <AvatarFallback className={cn('text-lg', square && 'rounded-lg')}>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => input.current?.click()}>
            Cambiar
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled || !src}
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
            setSrc(URL.createObjectURL(file));
          }}
        />
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};
