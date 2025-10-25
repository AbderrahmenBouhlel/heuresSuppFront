import { Component, EventEmitter, Output } from '@angular/core';
import { AnyNotification } from '../../data/models/models';
import { CommonModule } from '@angular/common';
import { NotificationListComponent, Variant } from '../components/notification-list-component/notification-list-component';
import { NotificationStore } from '../../data/uiStore/NotificationStore';
import { MatIcon } from '@angular/material/icon';
import { LoadState } from '../../../models/models';
import { NotificationUiState } from '../ui-state-servcie';
import { HostListener,ElementRef } from '@angular/core';


@Component({
  selector: 'app-notification-bell-component',
  imports: [NotificationListComponent,CommonModule,MatIcon],
  templateUrl: './notification-bell-component.html',
  styleUrl: './notification-bell-component.scss'
})
export class NotificationBellComponent {

   @Output() select = new EventEmitter<{ notification: AnyNotification; variant: Variant }>();
  
  public constructor(private notificationStore: NotificationStore,
    protected notificationUiState: NotificationUiState,
    private el: ElementRef
  ){
    // mock for now later this cmp will be completely driven by inputs and dump 
  }
 
  get notificationVM(): LoadState<AnyNotification[]> {
    return this.notificationStore.notificationsVM();
  }

  get unreadCount(): number {
    return this.notificationStore.unreadCount$();
  }


  handleSelect(event :{ notification: AnyNotification; variant: Variant }) {
    // the bellCompoent directly tell the store abut the seletec notifcation 
    // and pass the event up to parents to handle additiona things lie UI , navigation etc 
    this.notificationStore.selectNotification(event.notification);
    this.select.emit(event);
    // switch(event.variant) {
    //   case 'dropdown':
    //     this.notificationStore.selectNotification(event.notification);
    //     this.notificationUiState.closeDropdown();
    //     break;
    //   case 'sidebar':
    //     this.notificationUiState.closeSidebar();
    //     break;
    // }
  }

  closeDropdown() {
    this.notificationUiState.closeDropdown();
    this.notificationUiState.closeSidebar();
  }

  @HostListener('document:click', ['$event.target'])
  public onDocumentClick(target: EventTarget | null) {
    // Make sure target is an HTMLElement
    if (target instanceof HTMLElement && !this.el.nativeElement.contains(target)){
      this.closeDropdown();
    }
  }


}
