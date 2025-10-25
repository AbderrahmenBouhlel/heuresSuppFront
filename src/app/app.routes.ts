import { Routes } from '@angular/router';
import { RedirectComponent } from './core/ui/components/redirect-component/redirect-component';
import { ErrorPage } from './core/ui/pages/errors/error-page/error-page';

import { authRoleGuard } from './core/routing/Guards/authRole.guard';
import { LoginPage } from './core/ui/pages/loginPage/login-page';
import { UserRoleEnum } from './core/shared/models/models';
import { ForbiddenComponent } from './core/ui/pages/errors/forbidden/ForbiddenComponent';
import { NotFoundComponent } from './core/ui/pages/errors/not-found-component/not-found-component';
import { App } from './app';

// Assume you have a resolver and a simple component for the shared layout
import { AcademicYearResolver } from './core/routing/resolvers/AcademicYearResolver';

export const routes: Routes = [
    // The new parent route
    {
        path: '',
        component: App, // The parent component with a <router-outlet>
        canActivate: [authRoleGuard([UserRoleEnum.ADMIN,UserRoleEnum.TEACHER])], // Protect the entire area only authenticatd Teacher/ Admin
        resolve: {
            sharedData: AcademicYearResolver // sharedData will be void because the resolver will set the satte of the glbal academic year store and dont return anything
        },
        providers: [AcademicYearResolver],
        children: [
            // The existing routes are now children of the parent route
            {
                path: 'admin',
                loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
                canMatch: [authRoleGuard([UserRoleEnum.ADMIN])],
            },
            {
                path: 'teacher',
                loadChildren: () => import('./teacher/teacher.routes').then(m => m.TEACHERS_ROUTES),
                canMatch: [authRoleGuard([UserRoleEnum.TEACHER])],
            },
            {
                path: '',
                component: RedirectComponent,
            }
        ]
    },
    // The authentication and error routes remain outside the protected area
    {
        path: 'login',
        component: LoginPage,
    },
    {
        path: 'forbidden',
        component: ForbiddenComponent,
    },
    {
        path: 'error',
        component: ErrorPage,
    },
    {
        path: '**',
        component: NotFoundComponent,
    }
];