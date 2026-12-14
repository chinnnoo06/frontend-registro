import { Link } from 'react-router';
import { HiOutlineArrowLeft } from 'react-icons/hi2';

type TBackLinkProps = {
  href: string;
  children: string;
};

export const BackLink = ({ href, children }: TBackLinkProps) => (
  <Link to={href} className="mb-10 inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
    <HiOutlineArrowLeft className="size-4" aria-hidden /> {children}
  </Link>
);
