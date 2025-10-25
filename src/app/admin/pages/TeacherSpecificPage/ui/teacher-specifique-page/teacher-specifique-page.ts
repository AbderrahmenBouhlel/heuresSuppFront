import { Component, computed, OnDestroy, OnInit } from '@angular/core';
import { Header } from '../components/header/header';
import { Historique } from '../components/historique/historique';
import { MatIcon } from '@angular/material/icon';
import { TeachingSummaryComponent } from '../components/teaching-summary-component/teaching-summary-component';
import { ReclamationViewComponent } from '../components/Reclamation/reclamation-view-component/reclamation-view-component';
import { EmptyStateComponent } from '../components/empty-state-component/empty-state-component';
import { CommonModule } from '@angular/common';
import { ProcessStatusComponent } from '../../../../../core/ui/components/process-status-component/process-status-component';
import { TSpecifiqueStore } from '../../data/store/TSpecifiqueStore';
import { AdminNavigationService } from '../../../../uiServices/AdminNavigationService';
import { NotificationStore } from '../../../../../core/shared/notifications/data/uiStore/NotificationStore';
import { LoadState } from '../../../../../core/shared/models/models';
import { ITeacherHistory } from '../../data/models/models';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

enum TabOption {
  CHARGES_PROGRESS = 'CHARGES_PROGRESS',
  RECLAMATIONS = 'RECLAMATIONS',
  HISTORIQUE = 'HISTORIQUE'
}

@Component({
  selector: 'app-main-teacher-page',
  imports: [Header,Historique,
    TeachingSummaryComponent,
    ReclamationViewComponent,
    EmptyStateComponent,
    ProcessStatusComponent,
    CommonModule,
    MatIcon],
  templateUrl: './teacher-specifique-page.html',
  styleUrl: './teacher-specifique-page.css',
})
export class TeacherSpecifiquePage implements OnInit ,OnDestroy {

  selectedTab : TabOption = TabOption.RECLAMATIONS ;
  TabOption = TabOption ; // Expose enum to template

  private routeParamsEffect :Subscription | null = null;

  constructor(
    protected tSpecifiqueStore: TSpecifiqueStore,
    protected adminNavService :AdminNavigationService,
    private route: ActivatedRoute,
    private notificationStore:NotificationStore
  ) {

  }

  ngOnInit(): void {
    this.routeParamsEffect = this.route.queryParams.subscribe(params => {
      const yearId = params['yearId'] || null;
      let currentSelectedYearId = this.tSpecifiqueStore.getSelectedYearId();
      if (!yearId || yearId === currentSelectedYearId || this.tSpecifiqueStore.storeIsLoading()) return;
      const isSelectSuccess = this.tSpecifiqueStore.selectById(yearId);
      if (isSelectSuccess) {
        this.adminNavService.goToSameRouteWithParams({ yearId: yearId });
      }
      else{
        this.tSpecifiqueStore.selectById(currentSelectedYearId);
      }
    })
  }
  ngOnDestroy(): void {
    if (this.routeParamsEffect){
      this.routeParamsEffect.unsubscribe();
      this.routeParamsEffect = null;
    }
  }


  // for teacher infos
  teacherInfo$ = computed(()=>{
    return this.tSpecifiqueStore.teacherInfoVM();
  })


  // for charge and progree section
  overtimeProcessVM$ = computed(()=>{
    return this.tSpecifiqueStore.overtimeProcessVM();
  });
  teacherLoadsVM$ = computed(()=>{
    return this.tSpecifiqueStore.teachingLoadsVM();
  });


  hasPendingReclamation$ = computed<boolean>(()=>{
    const pendingReclamation = this.tSpecifiqueStore.pendingReclamationVM();
    return pendingReclamation.status === 'ready' && pendingReclamation.data !== null;
  });


  teacherHistoryVM$ = computed<LoadState<ITeacherHistory[]>>(()=>{
    return this.tSpecifiqueStore.teacherHistoryVM();
  });

  isCurrentYear: boolean = true; // Set to true if the current year is selected




  changeTab(tab: TabOption) {
    this.selectedTab = tab;
  }


  navBack(){
    this.adminNavService.goBack()
    this.notificationStore.selectedNotification$.set(null);
  }
}
