import type { ReactNode } from 'react';
import { FADE_IN } from '@/utils/motion/variants';
import { cn } from '@/utils/cn';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { FormSkeleton } from '../ui/skeletons/FormSkeleton';
import { Separator } from '../ui/shadcn/separator';
import { SettingsNav, type TSettingsNavItem } from './SettingsNav';

type TSettingsLayoutProps = {
  title: string;
  description: string;
  nav?: TSettingsNavItem[];
  children: ReactNode;
};

// Marco de las páginas de ajustes (perfil, empresa, plan, cuenta): título, separador, menú lateral y contenido.
export const SettingsLayout = ({ title, description, nav, children }: TSettingsLayoutProps) => {
  const loading = useDemoLoading();
  return (
  <div id="content" className="px-4 py-6 @7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl">
    <div className="space-y-0.5">
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </div>
    <Separator className="my-4 lg:my-6" />
    <div className="flex flex-1 flex-col gap-y-2 lg:flex-row lg:gap-x-12 lg:gap-y-0">
      {nav && (
        <aside className="top-20 self-start lg:sticky lg:w-1/5">
          <SettingsNav items={nav} />
        </aside>
      )}
      <div className={cn('flex w-full min-w-0 p-1', !loading && FADE_IN)}>{loading ? <FormSkeleton /> : children}</div>
    </div>
  </div>
);
};
