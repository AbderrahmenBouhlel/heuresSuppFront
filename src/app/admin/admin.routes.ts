import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './shared-layout/AdminLayoutComponent';
import { AdminDashboard } from './pages/MainAdminPage/ui/admin-dashboard-page/admin-dashboard';
import { TeacherSpecifiquePage } from './pages/TeacherSpecificPage/ui/teacher-specifique-page/teacher-specifique-page';
import { AdminTeacherResolver } from '../core/routing/resolvers/admin/AdminTeacherResolver';
import { AdminDashBoardResolver } from '../core/routing/resolvers/admin/AdminDashBoardResolver';
import { ClearTeacherStoreGuard } from '../core/routing/Guards/admin/ClearTeacherStoreGuard';
import { ClearAdminStoreGuard } from '../core/routing/Guards/admin/ClearAdminStoreGuard';
import { SetpOnePage } from './pages/StartNewYearPage/ui/pages/setp-one-page/setp-one-page';
import { StepTwoPage } from './pages/StartNewYearPage/ui/pages/step-two-page/step-two-page';
import { StepThreePage } from './pages/StartNewYearPage/ui/pages/step-three-page/step-three-page';
import { ParameterPage } from './pages/ParameterPage/ui/parameter-page/parameter-page';
import { StartYearSharedLayout } from './pages/StartNewYearPage/ui/StartYearSharedLayout/start-year-shared-layout';
import { StepOneGuard } from '../core/routing/Guards/admin/StartNewYearRoute/StepOneGuard';
import { StepTwoGuard } from '../core/routing/Guards/admin/StartNewYearRoute/StepTwoGuard';
import { StepThreeGuard } from '../core/routing/Guards/admin/StartNewYearRoute/StepThreeGuard';
import { ClearStartYearStoreGuard } from '../core/routing/Guards/admin/StartNewYearRoute/ClearStartYearStore';
import { AdminStartYearResolver } from '../core/routing/resolvers/admin/startNewYear/AdminStartYearResolver';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent, // layout wraps admin pages
    children: [
      {path: '', redirectTo: 'dashboard/accueil', pathMatch: 'full'},
      {
        path: 'dashboard',
        children: [
            {path: '', redirectTo: 'accueil', pathMatch: 'full'},
            {
              path: 'accueil',
              component: AdminDashboard,
              resolve: [AdminDashBoardResolver],
              canDeactivate: [ClearAdminStoreGuard]
            },
            {
              path: 'teacher/:id',
              component: TeacherSpecifiquePage,
              resolve: {
                teacherInfo: AdminTeacherResolver
              },
              canDeactivate: [ClearTeacherStoreGuard]
            }
        ],
        providers: [AdminDashBoardResolver,AdminTeacherResolver],
      },

      //nouvelle anee universitaire 
      {
        path:"nouvelle-annee-universitaire",
        component: StartYearSharedLayout,
        children:[
          { path: "", redirectTo: "etape-1", pathMatch: "full" },
          {
            path:'etape-1',
            component:SetpOnePage,
            canActivate: [StepOneGuard]
          },
          {
            path:'etape-2',
            component:StepTwoPage,
            canActivate:[StepTwoGuard]
          },
          {
            path:'etape-3',
            component: StepThreePage,
            canActivate:[StepThreeGuard]
          }
        ],
        resolve: [AdminStartYearResolver],
        canDeactivate: [ClearStartYearStoreGuard],
        providers: [AdminStartYearResolver],
      },

      {
        path: 'parameters',
        component: ParameterPage,
        // resolve:,
      }
    ],
    
  }
];
