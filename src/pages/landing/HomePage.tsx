import { Link } from 'react-router';

// `/` — marcador de lugar hasta que se diseñe la landing (components/landing).
export const HomePage = () => (
  <main className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-paper p-5 text-ink">
    <p className="text-base lg:text-lg">Jormenda</p>
    <Link to="/iniciar-sesion" className="text-sm font-semibold text-red-stamp underline-offset-4 hover:underline lg:text-base">Iniciar sesión</Link>
  </main>
);
