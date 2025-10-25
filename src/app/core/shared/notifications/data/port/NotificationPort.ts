import { AnyNotification } from "../models/models";



export interface NotificationPort {
  /** Fetch all notifications for the current user */
  fetchNotifications(): Promise<AnyNotification[]>;

  /** Mark a notification as read */
  markAsRead(notificationId: string): Promise<void>;

  /** Optional: mark all notifications as read */
  markAllAsRead?(userId: string): Promise<void>;

  /** Optional: subscribe to real-time incoming notifications */
  onNotification?(callback: (notif: AnyNotification) => void): void;

  /** Optional: disconnect from real-time updates (like on logout) */
  disconnect?(): void;
}