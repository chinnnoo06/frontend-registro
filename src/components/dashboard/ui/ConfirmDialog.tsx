import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './shadcn/alert-dialog';
import { Button } from './shadcn/button';

type TConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  desc: ReactNode;
  confirmText?: ReactNode;
  cancelBtnText?: string;
  destructive?: boolean;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
  handleConfirm: () => void;
};

// Diálogo de confirmación (ConfirmDialog de la referencia).
export const ConfirmDialog = ({ open, onOpenChange, title, desc, confirmText = 'Continuar', cancelBtnText = 'Cancelar', destructive, disabled, className, children, handleConfirm }: TConfirmDialogProps) => (
  <AlertDialog open={open} onOpenChange={onOpenChange}>
    <AlertDialogContent className={cn(className)}>
      <AlertDialogHeader className="text-start">
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription asChild>
          <div>{desc}</div>
        </AlertDialogDescription>
      </AlertDialogHeader>
      {children}
      <AlertDialogFooter>
        <AlertDialogCancel>{cancelBtnText}</AlertDialogCancel>
        <Button onClick={handleConfirm} variant={destructive ? 'destructive' : 'default'} disabled={disabled}>
          {confirmText}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
