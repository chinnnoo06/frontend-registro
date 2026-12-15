import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { HiOutlineArrowLeft } from 'react-icons/hi2';
import { FADE_IN } from '@/utils/motion/variants';

type TPageHeaderProps = {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  label?: string;
  back?: { href: string; label: string };
  /** Algo junto al título (avatar, estado…). */
  leading?: ReactNode;
};

// Encabezado de cada página (título, descripción y botones), como en la referencia.
export const PageHeader = ({ title, description, actions, label, back, leading }: TPageHeaderProps) => (
  <header className={`px-4 pt-6 @7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl ${FADE_IN}`}>
    {back && (
      <Link to={back.href} className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <HiOutlineArrowLeft className="size-4" aria-hidden /> {back.label}
      </Link>
    )}
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <div className="flex min-w-0 items-center gap-4">
        {leading}
        <div className="min-w-0">
          {label && <p className="mb-1 text-sm font-medium text-primary">{label}</p>}
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {description && <div className="text-muted-foreground">{description}</div>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  </header>
);
