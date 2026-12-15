import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { HiOutlineArrowRight, HiOutlineComputerDesktop, HiOutlineMoon, HiOutlineSun, HiOutlineUser } from 'react-icons/hi2';
import { useSearch } from '@/hooks/useSearch';
import { useTheme } from '@/hooks/useTheme';
import type { TNavGroup } from '@/types/navigation';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../ui/shadcn/command';
import { ScrollArea } from '../ui/shadcn/scroll-area';

type TCommandMenuProps = {
  nav: TNavGroup[];
  people?: { name: string; detail: string; url: string }[];
};

// Menú de comandos: ir a una sección, abrir a un trabajador o cambiar el tema.
export const CommandMenu = ({ nav, people = [] }: TCommandMenuProps) => {
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const { open, setOpen } = useSearch();

  const run = useCallback(
    (command: () => unknown) => {
      setOpen(false);
      command();
    },
    [setOpen],
  );

  return (
    <CommandDialog modal open={open} onOpenChange={setOpen} title="Buscar" description="Busca una sección, un trabajador o cambia el tema">
      <CommandInput placeholder="Escribe una sección o un nombre…" />
      <CommandList>
        <ScrollArea type="hover" className="h-72 pe-1">
          <CommandEmpty>Sin resultados.</CommandEmpty>
          {nav.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items.flatMap((item) => item.items?.map((sub) => ({ ...sub, title: `${item.title} › ${sub.title}` })) ?? [item]).map((item) => (
                <CommandItem key={item.url} value={item.title} onSelect={() => run(() => navigate(item.url))}>
                  <div className="flex size-4 items-center justify-center">
                    <HiOutlineArrowRight className="size-2 text-muted-foreground/80" />
                  </div>
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
          {people.length > 0 && (
            <CommandGroup heading="Trabajadores">
              {people.map((person) => (
                <CommandItem key={person.url} value={`${person.name} ${person.detail}`} onSelect={() => run(() => navigate(person.url))}>
                  <HiOutlineUser />
                  <span>{person.name}</span>
                  <span className="ms-auto truncate text-xs text-muted-foreground">{person.detail}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          <CommandSeparator />
          <CommandGroup heading="Tema">
            <CommandItem onSelect={() => run(() => setTheme('light'))}>
              <HiOutlineSun /> <span>Claro</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => setTheme('dark'))}>
              <HiOutlineMoon className="scale-90" /> <span>Oscuro</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => setTheme('system'))}>
              <HiOutlineComputerDesktop /> <span>Sistema</span>
            </CommandItem>
          </CommandGroup>
        </ScrollArea>
      </CommandList>
    </CommandDialog>
  );
};
