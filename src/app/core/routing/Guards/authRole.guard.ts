

import { CanMatchFn , Router } from "@angular/router";
import { inject } from "@angular/core";
import { AuthStore } from "../../shared/auth/uiStore/AuthStore";
import { TokenStorage } from "../../shared/TokenStorage";
import { Route  , UrlSegment } from "@angular/router";
import { UserRoleEnum } from "../../shared/models/models";


// guards are not reactive, so we can safely use signal inside them
// ensure that if app loads successfully then session is 100% ready when we pass the guard
// if session is already ready, we use it directly
// if not we call init() to load it (await is safe here because guards are not reactive)
export const authRoleGuard = (allowedRoles: UserRoleEnum[]): CanMatchFn => {
  return async (route : Route, segments : UrlSegment[]) => {
    const auth = inject(AuthStore);
    const router = inject(Router);
    
    const token = TokenStorage.get();
    if (!token) {
      return router.createUrlTree(['/login'], {
        queryParams: { returnTo: route.path || '' }
      });
    }

    try {
      let session = auth.session();
      if(session.status === 'unauthenticated') {
        session = await auth.init(); // ✅auth.init() throw erro if session cannot be established and we catch it below
      }
      if (!allowedRoles.includes(session.user!.role)) {
        return router.createUrlTree(['/forbidden']); // or maybe send to home
      }
      return true;
    } catch {
      // clear the session and redirect to login
      auth.clearSession();
      return router.createUrlTree(['/login'], {
        queryParams: { returnTo: route.path || '' }
      });
    }
  };


} 