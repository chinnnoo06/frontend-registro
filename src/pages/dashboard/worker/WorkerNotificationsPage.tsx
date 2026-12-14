import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { NotificationList } from '@/components/dashboard/notifications/NotificationList';
import { WORKER_NOTIFICATIONS } from '@/utils/data/notifications';

// /trabajador/notificaciones
export const WorkerNotificationsPage = () => (
  <>
    <WorkerPageTitle description={`${WORKER_NOTIFICATIONS.filter((notification) => !notification.read).length} sin leer`}>Notificaciones</WorkerPageTitle>
    <section className="max-w-3xl overflow-hidden rounded-xl border bg-card shadow-sm">
      <NotificationList notifications={WORKER_NOTIFICATIONS} />
    </section>
  </>
);
