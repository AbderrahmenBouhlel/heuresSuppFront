import { Injectable , signal, computed} from '@angular/core';
import { AnyNotification } from '../models/models';
import { Notification } from '../models/models';
import { effect } from '@angular/core';
import { AuthStore } from '../../../auth/uiStore/AuthStore';
import { InjectionToken } from '@angular/core';
import { NotificationPort } from '../port/NotificationPort';
import { Inject } from '@angular/core';
import { LoadState } from '../../../models/models';


export const NOTIFICATION_PORT= new InjectionToken<NotificationPort>('NOTIFICATION_PORT'); 

@Injectable({providedIn: 'root'})
export class NotificationStore {

  private notificationsState = signal<LoadState<AnyNotification[]>>({ status: 'idle' });
  selectedNotification$ = signal<AnyNotification | null>(null);

  constructor(@Inject(NOTIFICATION_PORT) private notificationPort: NotificationPort, private authStore: AuthStore) {
    effect(() => {
      const userId = this.authStore.currentUser()?.id ?? null;
      if (userId) {
        this.loadNotifications();
      }
    });
  }

  private async loadNotifications() {
    this.notificationsState.set({ status: 'loading' });
    try {
      const notifications = await this.notificationPort.fetchNotifications();
      this.notificationsState.set({ status: 'ready', data: notifications });
    } catch (error: any) {
      console.error('Error fetching notifications:', error);
      this.notificationsState.set({ status: 'error', message: error.message });
    }
  }

  readonly notificationsVM = computed<LoadState<AnyNotification[]>>(() => this.notificationsState());

  readonly unreadCount$ = computed<number>(() => {
    const state = this.notificationsVM();
    if (state.status === 'ready') {
      return state.data.filter(n => !n.readAt).length;
    }
    return 0;
  });



  async markRead(userNotificationId: string) {
    const vm = this.notificationsState();

    if (vm.status !== 'ready') return;

    // Optimistic update
    const updatedData = vm.data.map(n =>
      n.id === userNotificationId ? { ...n, readAt: new Date().toISOString() } : n
    );
    this.notificationsState.set({ status: 'ready', data: updatedData });

    try {
      await this.notificationPort.markAsRead(userNotificationId);
    } catch (error) {
      console.error(error);

      // Revert optimistic update
      const revertedData = vm.data.map(n =>
        n.id === userNotificationId ? { ...n, readAt: null } : n
      );
      this.notificationsState.set({ status: 'ready', data: revertedData });
    }
  }

  markAllRead() {
    // TODO: call backend to mark all as read
  }

  async selectNotification(n: AnyNotification) {
    console.log('Selecting notification:', n);
    this.selectedNotification$.set(JSON.parse(JSON.stringify(n))); // Deep clone
    // if notification is unread, mark it as read
    if (n.readAt === null) {
      await this.markRead(n.id);
    }
  }


  async reload(){
    await this.loadNotifications();
  }


}