import { Link } from 'react-router';
import { Avatar } from '../ui/Avatar';

type TWorkerIdentityProps = {
  name: string;
  initials: string;
  detail?: string;
  href?: string;
};

// Foto (o iniciales), nombre y un dato de apoyo. Con href, el nombre lleva al detalle.
export const WorkerIdentity = ({ name, initials, detail, href }: TWorkerIdentityProps) => (
  <div className="flex items-center gap-2.5">
    <Avatar initials={initials} />
    <div className="min-w-0">
      {href ? (
        <Link to={href} className="block truncate text-sm font-semibold text-ink underline-offset-4 hover:underline lg:text-sm">{name}</Link>
      ) : (
        <p className="truncate text-sm font-semibold text-ink lg:text-sm">{name}</p>
      )}
      {detail && <p className="truncate text-xs text-lead lg:text-xs">{detail}</p>}
    </div>
  </div>
);
