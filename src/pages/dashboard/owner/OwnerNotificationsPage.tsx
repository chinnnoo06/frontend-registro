import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { NotificationList } from '@/components/dashboard/notifications/NotificationList';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { OWNER_NOTIFICATIONS } from '@/utils/data/notifications';

// /empresa/notificaciones
export const OwnerNotificationsPage = () => {
  const unread = OWNER_NOTIFICATIONS.filter((notification) => !notification.read).length;

  return (
    <>
      <PageHeader title="Notificaciones" description={`${unread} sin leer`} actions={<ActionButton variant="outline">Marcar todas como leídas</ActionButton>} />
      <PageContent>
        <Card flush className="max-w-3xl">
          <NotificationList notifications={OWNER_NOTIFICATIONS} />
        </Card>
      </PageContent>
    </>
  );
};
