import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { routes } from './app.routes';
import { AUTH_PORT } from './core/shared/auth/uiStore/AuthStore';
import { AuthAdapter } from './core/shared/auth/adpaters/authAdapter';

import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ACADEMIC_YEAR_PORT } from './core/shared/academicYears/uiStore/AcademicYearStore';
import { AcademicYearAdapter } from './core/shared/academicYears/adapter/AcademicYearAdapter';
import { TEACHER_PORT } from './teacher/data/uiStore/TeacherStore';
import { TeacherAdapter } from './teacher/data/adapters/TeacherAdapter';

import { AdminAdapter } from './admin/pages/MainAdminPage/data/adapters/AdminAdapter';

import { ADMIN_PORT } from './admin/pages/MainAdminPage/data/uiStore/AdminDashBoardStore';
import { NOTIFICATION_PORT } from './core/shared/notifications/data/uiStore/NotificationStore';
import { NotificationAdapter } from './core/shared/notifications/data/adapter/notificationAdapter';

import { TEACHER_SPECIFIC_PORT } from './admin/pages/TeacherSpecificPage/data/store/TSpecifiqueStore';
import { TSpecifiqueAdapter } from './admin/pages/TeacherSpecificPage/data/adapter/TSpecifique.adapter';

import { START_NEW_YEAR_PORT } from './admin/pages/StartNewYearPage/data/store/StartYearStore';
import { StartNewYearAdapter } from './admin/pages/StartNewYearPage/data/adapter/StartNewYearAdapter';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),   // ✅ Use DI here
    provideCharts(withDefaultRegisterables()),
    provideToastr(),
    provideAnimations(),
    { provide: AUTH_PORT, useClass: AuthAdapter },
    { provide: ACADEMIC_YEAR_PORT, useClass: AcademicYearAdapter },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: TEACHER_PORT, useClass: TeacherAdapter },
    { provide: ADMIN_PORT, useClass: AdminAdapter },
    { provide: NOTIFICATION_PORT, useClass: NotificationAdapter },

    { provide: TEACHER_SPECIFIC_PORT, useClass: TSpecifiqueAdapter },

    { provide: START_NEW_YEAR_PORT, useClass: StartNewYearAdapter },
    
  ]
};
