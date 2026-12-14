import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './shadcn/dialog';

type TModalProps = {
  open: boolean;
  onClose?: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: 'md' | 'lg';
  /** Modal obligatorio: no se cierra con Esc, ni con el fondo, ni con la X. */
  required?: boolean;
};

const SIZE = { md: 'sm:max-w-lg', lg: 'sm:max-w-2xl' } as const;

// Diálogo del dashboard sobre el Dialog de shadcn/ui (como «Add New User» de la referencia).
export const Modal = ({ open, onClose, title, description, children, footer, size = 'md', required = false }: TModalProps) => (
  <Dialog open={open} onOpenChange={(value) => !value && !required && onClose?.()}>
    <DialogContent
      className={cn('flex max-h-[90dvh] flex-col gap-4', SIZE[size])}
      showCloseButton={!required}
      onEscapeKeyDown={(event) => required && event.preventDefault()}
      onInteractOutside={(event) => required && event.preventDefault()}
    >
      <DialogHeader className="text-start">
        <DialogTitle>{title}</DialogTitle>
        {description ? <DialogDescription asChild><div>{description}</div></DialogDescription> : <DialogDescription className="sr-only">{title}</DialogDescription>}
      </DialogHeader>
      {children && <div className="-me-3 overflow-y-auto py-1 pe-3">{children}</div>}
      {footer && <DialogFooter className="gap-2">{footer}</DialogFooter>}
    </DialogContent>
  </Dialog>
);
