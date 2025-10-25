import { Component, computed, EffectRef, Signal, effect, untracked, OnDestroy } from '@angular/core';
import { TeacherStore } from '../../../data/uiStore/TeacherStore';
import { Dropdown } from '../../../../core/ui/components/dropdown/dropdown';
import { MatIcon } from '@angular/material/icon';
import { ChargeHoraire } from '../../components/charge-horaire/charge-horaire';
import { PaimentDocs } from '../../components/paiment-docs/paiment-docs';
import { AuthStore } from '../../../../core/shared/auth/uiStore/AuthStore';
import { CommonModule } from '@angular/common';
import { LoadState, User } from '../../../../core/shared/models/models';
import { AcademicYear } from '../../../../core/shared/academicYears/models/models';
import { TeacherActiveProfile } from '../../../../core/shared/models/Teacher.models';
import { NavBar } from '../../../../core/ui/components/nav-bar/nav-bar';
import { ProcessStatusEnum } from '../../../../core/shared/models/overtimeProcess.models';
import { ProcessStatusComponent } from '../../../../core/ui/components/process-status-component/process-status-component';
import { NotificationStore } from '../../../../core/shared/notifications/data/uiStore/NotificationStore';
import { NotificationUiState } from '../../../../core/shared/notifications/ui/ui-state-servcie';
import { NotificationBellComponent } from '../../../../core/shared/notifications/ui/notification-bell-component/notification-bell-component';
import { AnyNotification  } from '../../../../core/shared/notifications/data/models/models';
import { Variant } from '../../../../core/shared/notifications/ui/components/notification-list-component/notification-list-component';

@Component({
  selector: 'app-teacher-main-page',
  imports: [ProcessStatusComponent,
    NavBar,
    Dropdown,MatIcon,CommonModule,
    ChargeHoraire,PaimentDocs,
    NotificationBellComponent
  ],
  templateUrl: './teacher-main-page.html',
  styleUrl: './teacher-main-page.scss',
  standalone: true,
})
export class TeacherMainPage implements OnDestroy{
 
  //notificationSelectedEff: EffectRef;
  constructor(
    protected authStore: AuthStore,
    protected teacherStore: TeacherStore, 
    private notificationStore: NotificationStore,
    private notificationUiState:NotificationUiState
  ) {
    // ** we dont this effect right now 
    // ** we just open the sideBar when cliquing a notification from the dropdown 
    // this.notificationSelectedEff = effect(() => {
    //   const selected = this.notificationStore.selectedNotification$();    
    //   untracked(() => {
    //     if (selected ){
    //       this.notificationUiState.openSidebar();
    //     }

    //   })
    // })
  }

  ngOnDestroy(): void {
    //this.notificationSelectedEff.destroy();
    this.teacherStore.clearStore();
  }

  get yearsVM (): Signal<AcademicYear[]> {
    return this.teacherStore.yearsVM;
  }

  getTeacherProfile:Signal<TeacherActiveProfile | null> = computed(()=>{
    const teacherInfo = this.teacherStore.teacherInfo();
    return teacherInfo?.profile ?? null;
  });
  getUserData:Signal<User|null> = computed(()=>{
     const teacherInfo = this.teacherStore.teacherInfo();
    return teacherInfo?.user ?? null;
  });



  getActiveYears:Signal<AcademicYear[]> = computed(()=>{
    const profile = this.getTeacherProfile();
    const activeYearsIds = profile?.activeYears;
    const allYears = this.teacherStore.yearsVM();
    if (activeYearsIds) {
      return allYears.filter(year => activeYearsIds.includes(year.id));
    }
    return [];
  });



  getCurrentYearProcessStatusVM = computed<LoadState<ProcessStatusEnum>>(() => {
    const teacherYearVM = this.teacherStore.yearDataVM();
    switch (teacherYearVM.status) {
      case 'ready':
        const status = teacherYearVM.data.getProcessStatus?.();
        if (status) {
          return { status: 'ready', data: status };
        }
        return { status: 'loading' }; // fallback if status is undefined

      case 'loading':
      case 'idle': // handle idle explicitly
        return { status: 'loading' };

      case 'error':
        return { status: 'error', message: teacherYearVM.message };

      default:
        return { status: 'loading' }; // fallback for safety
    }
  });



  // specify how cliquing a notification should be handled
  handleSelect(event :{ notification: AnyNotification; variant: Variant }):void {
    switch(event.variant) {
      case 'dropdown':
        this.notificationUiState.openSidebar();
        this.notificationUiState.closeDropdown();
        break;
      case 'sidebar':
        this.notificationUiState.closeSidebar();
        break;
    }
  }




  logout(): void {
    this.authStore.logout();
  }

}
