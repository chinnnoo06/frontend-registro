import { Link } from 'react-router';

// Pie de las pantallas de acceso. Las páginas legales son públicas (se hacen con la landing).
export const AuthFooter = () => (
  <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-lead lg:text-[0.8125rem]">
    <Link to="/aviso-de-privacidad" className="hover:text-ink">Aviso de privacidad</Link>
    <span className="h-3 w-px bg-border" aria-hidden />
    <Link to="/terminos" className="hover:text-ink">Términos</Link>
    <span className="h-3 w-px bg-border" aria-hidden />
    <span>© 2027 Jormenda</span>
  </footer>
);
