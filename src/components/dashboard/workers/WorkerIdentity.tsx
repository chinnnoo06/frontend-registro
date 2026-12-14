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
  <div className="flex items-center gap-3">
    <Avatar initials={initials} size="sm" className="size-8" />
    <div className="min-w-0 leading-tight">
      {href ? (
        <Link to={href} className="block truncate font-medium underline-offset-4 hover:underline">{name}</Link>
      ) : (
        <p className="truncate font-medium">{name}</p>
      )}
      {detail && <p className="cifra truncate text-xs text-muted-foreground">{detail}</p>}
    </div>
  </div>
);
