import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { NotificationList } from '@/components/dashboard/notifications/NotificationList';
import { WORKER_NOTIFICATIONS } from '@/utils/data/notifications';

// /trabajador/notificaciones
export const WorkerNotificationsPage = () => (
  <>
    <WorkerPageTitle description={`${WORKER_NOTIFICATIONS.filter((notification) => !notification.read).length} sin leer`}>Notificaciones</WorkerPageTitle>
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <NotificationList notifications={WORKER_NOTIFICATIONS} />
    </section>
  </>
);
