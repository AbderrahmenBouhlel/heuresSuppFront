import { Component, OnDestroy } from '@angular/core';
import { NavBar } from '../../core/ui/components/nav-bar/nav-bar';
import { AuthStore } from '../../core/shared/auth/uiStore/AuthStore';
import { Signal } from '@angular/core';
import { AdminData } from '../../core/shared/models/Admin.models';
import { RouterModule } from '@angular/router';
import { computed } from '@angular/core';
import { AdminActiveProfile } from '../../core/shared/models/Admin.models';
import { User } from '../../core/shared/models/models';
import { AdminNavigationService } from '../uiServices/AdminNavigationService';
import { NotificationBellComponent } from '../../core/shared/notifications/ui/notification-bell-component/notification-bell-component';
import { AnyNotification } from '../../core/shared/notifications/data/models/models';
import { Variant } from '../../core/shared/notifications/ui/components/notification-list-component/notification-list-component';
import { NotificationUiState } from '../../core/shared/notifications/ui/ui-state-servcie';
import { SideBarComponent, SideBarItem } from '../../core/ui/components/side-bar-component/side-bar-component';
import { HomeSVGIconComponent } from '../../core/ui/icons/home-svgicon-component/home-svgicon-component';
import { SettingsSVGIconComponent } from '../../core/ui/icons/settings-svgicon-component/settings-svgicon-component';
import { CalenderSVGIconComponent } from '../../core/ui/icons/calender-svgicon-component/calender-svgicon-component';
import { NAV_BAR_HEIGHT , SIDE_BAR_WIDTH_COLLAPSED } from '../../core/shared/constants';
import { LogoutSVGIconComponent } from '../../core/ui/icons/logout-svgicon-component/logout-svgicon-component';

@Component({
  selector: 'app-admin-shared-layout',
  imports: [NavBar,RouterModule,NotificationBellComponent,SideBarComponent],
  templateUrl: './AdminLayoutComponent.html',
  styleUrl: './AdminLayoutComponent.scss'
})
export class AdminLayoutComponent implements OnDestroy {

  navBarHeight = NAV_BAR_HEIGHT;
  sideBarWidth = SIDE_BAR_WIDTH_COLLAPSED;

  //notificationSelectedEff: EffectRef;
  constructor(
    protected authStore: AuthStore , 
    private adminNavigationService: AdminNavigationService,
    private notificationUiState: NotificationUiState
  ) {
  }



  
  ngOnDestroy(): void {
    console.log('----------------------------------------------- shared layout component destroyed -----------------------------------------------------------');
    // if(this.notificationSelectedEff){
    //   this.notificationSelectedEff.destroy();
    // } 
  }



  onLogout(){
    this.authStore.logout()
  }


  get admin(): Signal<AdminData|null> {
    return this.authStore.admin;
  }


  getUser :Signal<User| null> = computed(()=>{
    const vm = this.admin();
    return vm?.user ?? null;
  })

  getProfile :Signal<AdminActiveProfile| null> = computed(()=>{
    const vm = this.admin();
    return vm?.profile ?? null;
  })



  handleNotificationSelect(event :{ notification: AnyNotification; variant: Variant }) {
    if (event.notification.notification.createdBy) { // assuming createdBy is the teacher's id
      this.adminNavigationService.navigateFromNotification(event.notification);
      this.notificationUiState.handleSelectNotification();
    }
  }


  sideBarItems :SideBarItem[] = [
    {
      id:'accueil',
      title: 'Accueil',
      subTitle: 'Vue d\'ensemble du dashboard',
      icon: HomeSVGIconComponent,
      route: '/admin/dashboard/accueil',
      handleClick: () => this.adminNavigationService.goToDashboardHome(),
    },
    {
      id:'parameters',
      title: 'Paramètres',
      subTitle: 'Configuration du système',
      icon: SettingsSVGIconComponent,
      route: '/admin/parameters',
      handleClick: () => this.adminNavigationService.goToParameterPage(),
    },
    {
      id:'nouvelle-annee-academique',
      title: 'Nouvelle Année Académique',
      subTitle: 'Assistant de création d\'année',
      icon: CalenderSVGIconComponent,
      route: '/admin/nouvelle-annee-universitaire',
      handleClick: () => this.adminNavigationService.goToStartNewAcademicYearPage(),
    },
    // ------------------- Logout item -------------------
    {
      id:'logout',
      title: 'Se déconnecter',
      subTitle: 'Quitter le compte',
      icon: LogoutSVGIconComponent, // or use any logout icon component
      route: '', // no route needed
      handleClick: () => this.onLogout() // call your logout method
    }
  ]

}
