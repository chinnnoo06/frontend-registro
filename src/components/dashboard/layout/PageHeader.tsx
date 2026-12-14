import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { HiOutlineArrowLeft } from 'react-icons/hi2';
import { SectionLabel } from '../ui/SectionLabel';
import { SectionTitle } from '../ui/SectionTitle';

type TPageHeaderProps = {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  label?: string;
  back?: { href: string; label: string };
  /** Algo junto al título (avatar, estado…). */
  leading?: ReactNode;
};

// Encabezado de cada página del dueño y del admin.
export const PageHeader = ({ title, description, actions, label, back, leading }: TPageHeaderProps) => (
  <header className="flex flex-col gap-5 px-5 pt-5 md:flex-row md:items-end md:justify-between lg:px-10 lg:pt-10">
    <div className="min-w-0">
      {back && (
        <Link to={back.href} className="mb-5 inline-flex items-center gap-1 text-sm font-semibold text-lead transition-colors hover:text-ink lg:text-sm">
          <HiOutlineArrowLeft className="size-4 lg:size-4" aria-hidden /> {back.label}
        </Link>
      )}
      <div className="flex items-center gap-5">
        {leading}
        <div className="min-w-0">
          {label && <SectionLabel variant="primary" className="mb-2.5">{label}</SectionLabel>}
          <SectionTitle>{title}</SectionTitle>
          {description && <div className="mt-2.5 max-w-2xl text-sm text-lead lg:text-base">{description}</div>}
        </div>
      </div>
    </div>
    {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
  </header>
);
