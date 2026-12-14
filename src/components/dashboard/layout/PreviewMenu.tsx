import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { HiOutlineEye, HiOutlineXMark } from 'react-icons/hi2';
import { SectionLabel } from '../ui/SectionLabel';

// Solo para la fase de diseño: atajos para recorrer todas las pantallas y sus estados de ejemplo
// (los estados se eligen con ?estado=… en la URL). Se quita cuando se conecte el backend.

const GROUPS = [
  {
    title: 'Acceso',
    links: [
      ['/iniciar-sesion', 'Iniciar sesión'],
      ['/iniciar-sesion?estado=error', '· credenciales incorrectas'],
      ['/iniciar-sesion?estado=verificar', '· verifica tu correo'],
      ['/registro?token=demo', 'Registro de empresa'],
      ['/registro?token=demo&estado=vencida', '· invitación vencida'],
      ['/registro?token=demo&estado=usada', '· invitación ya usada'],
      ['/registro?token=demo&estado=enviado', '· revisa tu correo'],
      ['/verificar-correo?token=demo', 'Verificar correo'],
      ['/verificar-correo?token=demo&estado=vencido', '· enlace vencido'],
      ['/olvide-mi-contrasena', 'Olvidé mi contraseña'],
      ['/restablecer-contrasena?token=demo', 'Restablecer contraseña'],
      ['/restablecer-contrasena?token=demo&estado=vencido', '· enlace vencido'],
      ['/confirmar-correo?token=demo', 'Confirmar correo'],
      ['/activar-cuenta?token=demo', 'Activar cuenta (trabajador)'],
      ['/activar-cuenta?token=demo&estado=vencido', '· enlace vencido'],
      ['/activar-cuenta?token=demo&estado=bloqueada', '· no puede activar'],
    ],
  },
  {
    title: 'Estado de la empresa',
    links: [
      ['/empresa/en-revision', 'En revisión'],
      ['/empresa/rechazada', 'Rechazada'],
      ['/empresa/suspendida', 'Suspendida'],
    ],
  },
  {
    title: 'Dueño',
    links: [
      ['/empresa/inicio', 'Inicio'],
      ['/empresa/inicio?servicio=gracia', '· en periodo de gracia'],
      ['/empresa/inicio?servicio=vencido', '· servicio vencido'],
      ['/empresa/inicio?aviso-nuevo=1', '· aviso de privacidad nuevo'],
      ['/empresa/trabajadores', 'Trabajadores'],
      ['/empresa/trabajadores/nuevo', 'Alta de trabajador'],
      ['/empresa/trabajadores/t10', 'Detalle de trabajador'],
      ['/empresa/trabajadores/t10/editar', 'Editar trabajador'],
      ['/empresa/trabajadores/t10/semana', 'Semana del trabajador'],
      ['/empresa/trabajadores/t10/semana?salario=vacio', '· sin salario capturado'],
      ['/empresa/trabajadores/t10/registros', 'Registros del trabajador'],
      ['/empresa/trabajadores/t05/condiciones', 'Embarazo y lactancia'],
      ['/empresa/corte-semanal', 'Corte semanal'],
      ['/empresa/correcciones', 'Correcciones'],
      ['/empresa/avisos-legales', 'Avisos legales'],
      ['/empresa/bitacora', 'Bitácora'],
      ['/empresa/notificaciones', 'Notificaciones'],
      ['/empresa/datos', 'Datos de la empresa'],
      ['/empresa/plan', 'Mi plan'],
      ['/empresa/perfil', 'Mi perfil'],
    ],
  },
  {
    title: 'Trabajador',
    links: [
      ['/trabajador', 'Hoy'],
      ['/trabajador?estado=suspendida', '· empresa suspendida'],
      ['/trabajador?estado=vencido', '· servicio vencido'],
      ['/trabajador?estado=sin-conexion', '· sin conexión'],
      ['/trabajador?aviso-nuevo=1', '· aviso de privacidad nuevo'],
      ['/trabajador/semana', 'Semana'],
      ['/trabajador/historial', 'Historial'],
      ['/trabajador/correcciones', 'Correcciones'],
      ['/trabajador/correcciones/nueva', 'Solicitar corrección'],
      ['/trabajador/notificaciones', 'Notificaciones'],
      ['/trabajador/perfil', 'Perfil'],
    ],
  },
  {
    title: 'Administrador',
    links: [
      ['/admin/iniciar-sesion', 'Iniciar sesión'],
      ['/admin/olvide-mi-contrasena', 'Olvidé mi contraseña'],
      ['/admin/restablecer-contrasena?token=demo', 'Restablecer contraseña'],
      ['/admin/confirmar-correo?token=demo', 'Confirmar correo'],
      ['/admin/empresas', 'Empresas'],
      ['/admin/empresas/e1', 'Detalle de empresa'],
      ['/admin/empresas/e2', '· empresa pendiente'],
      ['/admin/empresas/e8', '· empresa suspendida'],
      ['/admin/empresas/e1/bitacora', 'Bitácora de empresa'],
      ['/admin/invitaciones', 'Invitaciones'],
      ['/admin/mi-cuenta', 'Mi cuenta'],
    ],
  },
  {
    title: 'Generales',
    links: [
      ['/error/401', 'Sesión terminada (401)'],
      ['/error/403', 'Sin acceso (403)'],
      ['/no-existe', 'Página no encontrada (404)'],
      ['/error/500', 'Error del servidor (500)'],
      ['/error/503', 'Mantenimiento (503)'],
      ['/empresa/inicio?cargando=1', 'Inicio cargando (esqueletos)'],
      ['/empresa/trabajadores?cargando=1', 'Trabajadores cargando'],
    ],
  },
] as const;

export const PreviewMenu = () => {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const current = `${pathname}${search}`;

  return (
    <div className="fixed end-5 bottom-25 z-[60] md:bottom-5 print:hidden">
      {open && (
        <nav aria-label="Vista previa" className="mb-2.5 max-h-[70dvh] w-70 overflow-y-auto rounded-lg border border-border bg-card p-2.5">
          <SectionLabel className="mb-2.5 px-2.5">Vista previa · fase de diseño</SectionLabel>
          {GROUPS.map((group) => (
            <div key={group.title} className="mb-2.5">
              <p className="px-2.5 py-1 text-sm font-semibold text-foreground">{group.title}</p>
              {group.links.map(([href, label]) => (
                <Link
                  key={href}
                  to={href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2.5 py-1 text-sm transition-colors hover:bg-bone hover:text-foreground ${current === href ? 'bg-bone font-semibold text-foreground' : 'text-muted-foreground'}`}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ms-auto flex cursor-pointer items-center gap-2.5 rounded-full bg-ink px-2.5 py-2.5 text-xs font-semibold text-card"
      >
        {open ? <HiOutlineXMark className="size-4" aria-hidden /> : <HiOutlineEye className="size-4" aria-hidden />}
        Vista previa
      </button>
    </div>
  );
};
