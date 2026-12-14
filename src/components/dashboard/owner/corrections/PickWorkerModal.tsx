import { useNavigate } from 'react-router';
import { WORKERS } from '@/utils/data/workers';
import { Avatar, AvatarFallback } from '../../ui/shadcn/avatar';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../../ui/shadcn/command';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/shadcn/dialog';

type TPickWorkerModalProps = {
  open: boolean;
  onClose: () => void;
};

// «Corregir un registro»: buscas al trabajador (como el buscador de la referencia) y te lleva a sus registros.
export const PickWorkerModal = ({ open, onClose }: TPickWorkerModalProps) => {
  const navigate = useNavigate();

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
        <DialogHeader className="px-6 pt-6 pb-4 text-start">
          <DialogTitle>¿De quién es el registro?</DialogTitle>
          <DialogDescription>Te llevamos a sus registros para corregir la marca.</DialogDescription>
        </DialogHeader>
        <Command className="border-t">
          <CommandInput placeholder="Buscar por nombre o puesto…" />
          <CommandList className="max-h-80">
            <CommandEmpty>No encontramos a nadie con ese nombre.</CommandEmpty>
            <CommandGroup heading="Trabajadores activos">
              {WORKERS.filter((worker) => worker.status === 'active').map((worker) => (
                <CommandItem key={worker.id} value={`${worker.name} ${worker.position}`} onSelect={() => navigate(`/empresa/trabajadores/${worker.id}/registros`)}>
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">{worker.initials}</AvatarFallback>
                  </Avatar>
                  <div className="grid text-start leading-tight">
                    <span className="font-medium">{worker.name}</span>
                    <span className="text-xs text-muted-foreground">{worker.position}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
};
