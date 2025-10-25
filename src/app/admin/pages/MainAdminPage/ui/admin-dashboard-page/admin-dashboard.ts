import { Component, Signal, signal, EffectRef , untracked , effect, OnDestroy, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Charts } from '../Components/charts/charts';
import { StatsOverview } from '../Components/stats-overview/stats-overview';
import { MatIconModule } from '@angular/material/icon';
import { AuthStore } from '../../../../../core/shared/auth/uiStore/AuthStore';
import { TeacherListComponent } from '../Components/teacher-list-component/teacher-list-component';
import { MatTabsModule } from '@angular/material/tabs';
import { AcademicYear } from '../../../../../core/shared/academicYears/models/models';
import { Dropdown } from '../../../../../core/ui/components/dropdown/dropdown';
import { AdminDashBoardStore } from '../../data/uiStore/AdminDashBoardStore';



@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule,TeacherListComponent,
    MatIconModule,MatTabsModule,
    StatsOverview,Charts,
    Dropdown
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
  standalone: true,
})
export class AdminDashboard {

  constructor(protected authStore: AuthStore , protected adminStore: AdminDashBoardStore) {}


  years = computed<AcademicYear[]>(() => {
    return this.adminStore.years()
  });

  

}
