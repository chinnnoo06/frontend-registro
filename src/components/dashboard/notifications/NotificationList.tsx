import type { IconType } from 'react-icons';
import { HiOutlineClipboardDocumentCheck, HiOutlineCreditCard, HiOutlineExclamationTriangle, HiOutlineUserCircle } from 'react-icons/hi2';
import type { TNotification } from '@/types/notification';

type TNotificationListProps = {
  notifications: TNotification[];
};

const KIND: Record<TNotification['kind'], { icon: IconType; box: string }> = {
  correction: { icon: HiOutlineClipboardDocumentCheck, box: 'bg-ink/8 text-foreground' },
  warning: { icon: HiOutlineExclamationTriangle, box: 'bg-alert/10 text-alert' },
  service: { icon: HiOutlineCreditCard, box: 'bg-red-stamp/10 text-red-stamp' },
  account: { icon: HiOutlineUserCircle, box: 'bg-bone text-muted-foreground' },
};

// Lista de notificaciones; las no leídas llevan fondo y punto.
export const NotificationList = ({ notifications }: TNotificationListProps) => (
  <ul>
    {notifications.map((notification) => {
      const { icon: Icon, box } = KIND[notification.kind];
      return (
        <li key={notification.id} className={`flex gap-5 border-b border-border px-5 py-5 last:border-0 ${notification.read ? '' : 'bg-paper'}`}>
          <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${box}`}>
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className={`text-sm text-foreground ${notification.read ? '' : 'font-semibold'}`}>{notification.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{notification.detail}</p>
            <p className="mt-1 text-xs text-muted-foreground">{notification.when}</p>
          </div>
          {!notification.read && <span className="mt-2 size-2.5 shrink-0 rounded-full bg-red-stamp" aria-label="Sin leer" />}
        </li>
      );
    })}
  </ul>
);
