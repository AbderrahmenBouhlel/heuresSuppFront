import { Component ,Input, Output, EventEmitter} from '@angular/core';
import { AnyNotification } from '../../../data/models/models';
import { DatePipe ,CommonModule} from '@angular/common';
import { RelativeTimePipe } from '../../../../../ui/pipes/relativeTime/relative-time-pipe';
import { MatIcon } from '@angular/material/icon';
import { NotificationStore } from '../../../data/uiStore/NotificationStore';
import { LoadState } from '../../../../models/models';
import { computed } from '@angular/core';

export type Variant = 'dropdown' | 'sidebar';

@Component({
  selector: 'app-notification-list-component',
  imports: [CommonModule,RelativeTimePipe,MatIcon],
  templateUrl: './notification-list-component.html',
  styleUrl: './notification-list-component.scss'
})
export class NotificationListComponent {

  @Input() variant: Variant = 'dropdown';
  @Input() selectAll = false;
  @Output() select = new EventEmitter<{ notification: AnyNotification; variant: Variant }>();


  public constructor(private notificationStore: NotificationStore,
  ) {
    // mock for now later this cmp will be completely driven by inputs and dump 
  }
    
  get notificationVM(): LoadState<AnyNotification[]> {
    return this.notificationStore.notificationsVM();
  }
  get unreadCount(): number {
    return this.notificationStore.unreadCount$();
  }

  notifications = computed<AnyNotification[]>(() => {
    const vm = this.notificationVM;
    if (vm.status === 'ready') {
      // sort newest first
      const sortedNot = vm.data.sort(
        (a, b) =>
          new Date(b.notification.createdAt).getTime() -
          new Date(a.notification.createdAt).getTime()
      );

      // return all if selectAll, else latest 4
      return this.selectAll ? sortedNot : sortedNot.slice(0, 4);
    }
    return [];
  });
  

  onSelect(n: AnyNotification) {
    this.select.emit({ notification: n, variant: this.variant });
  }

  getTitle(notification: AnyNotification): string {
    const n = notification.notification;
    switch (n.type) {
      case 'CHARGE_PUBLISHED':
        return `Charges horaires publiées pour l'année ${n.context.academicYearCode}`;
      case 'RECLAMATION_SUBMITTED':
        return `Nouvelle réclamation de ${n.context.teacherName}`;
      case 'RECLAMATION_HANDLED':
        // Distinguish resolved vs rejected
        if (n.context.status === 'RESOLVED') {
          return `Réclamation résolue de ${n.context.academicYearCode}`;
        } else if (n.context.status === 'REJECTED') {
          return `Réclamation rejetée de ${n.context.academicYearCode}`;
        } else {
          return 'Réclamation mise à jour';
        }
      case 'PAYMENT_ISSUED':
        return `Paiement émis pour l'année ${n.context.academicYearId}`;
      default:
        return 'Notification';
    }
  }

  getSubtitle(notification: AnyNotification): string {
    const n = notification.notification;
    switch (n.type) {
      case 'RECLAMATION_SUBMITTED':
        return n.context.summary; // Human-friendly summary
      case 'CHARGE_PUBLISHED':
        return n.context.message || 'Les charges horaires sont disponibles.';
      case 'RECLAMATION_HANDLED':
        // Show justification for rejected, message for resolved
        if (n.context.status === 'RESOLVED') {
          return n.context.message || 'La réclamation a été traitée avec succès.';
        } else if (n.context.status === 'REJECTED') {
          return n.context.message || 'La réclamation a été rejetée.';
        } else {
          return '';
        }
      case 'PAYMENT_ISSUED':
        return n.context.message || `Paiement de ${n.context.totalAmount} € émis.`;
      default:
        return '';
    }
  }


  getNotificationClasses(n: AnyNotification): string {
    const base = 'cursor-pointer transition-all duration-150 hover:shadow-sm p-3';
    switch (n.notification.type) {
      case 'RECLAMATION_SUBMITTED':
        return `${base}  border-yellow-400`;
      case 'RECLAMATION_HANDLED':
        return n.notification.context.status === 'RESOLVED'
          ? `${base} border-green-400`
          : `${base}  border-red-400 bg-red-50/80 hover:bg-red-50!`;  // rejected
      case 'CHARGE_PUBLISHED':
        return `${base}  border-blue-400`;
      case 'PAYMENT_ISSUED':
        return `${base}  border-purple-400`;
      default:
        return `${base}  border-gray-200`;
    }
  }


  getNotificationIcon(n: AnyNotification): string {
    switch (n.notification.type) {
      case 'RECLAMATION_SUBMITTED':
        return 'report_problem'; // or 'assignment_turned_in'
      case 'RECLAMATION_HANDLED':
        return n.notification.context.status === 'RESOLVED'
          ? 'check_circle'  // green for resolved
          : 'cancel';       // red / rejected
      case 'CHARGE_PUBLISHED':
        return 'event_note'; // schedule / calendar icon
      case 'PAYMENT_ISSUED':
        return 'paid'; // payment / money icon
      default:
        return 'notifications';
    }
  }

  getIconColor(n: AnyNotification): string {
    switch (n.notification.type) {
      case 'RECLAMATION_SUBMITTED':
        return 'text-yellow-500! bg-yellow-100';
      case 'RECLAMATION_HANDLED':
        return n.notification.context.status === 'RESOLVED'
          ? 'text-green-500! bg-green-100'
          : 'text-red-500! bg-red-100';   // rejected is red
      case 'CHARGE_PUBLISHED':
        return 'text-blue-500! bg-blue-100';
      case 'PAYMENT_ISSUED':
        return 'text-purple-500! bg-purple-100';
      default:
        return 'text-gray-500! bg-gray-100';
    }
  }


}
