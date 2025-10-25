import { Injectable } from "@angular/core";
import { CanDeactivate } from "@angular/router";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { AdminDashBoardStore } from "../../../../admin/pages/MainAdminPage/data/uiStore/AdminDashBoardStore";


@Injectable({ providedIn: 'root' })
export class ClearAdminStoreGuard implements CanDeactivate<unknown>{
    constructor(private adminStore:AdminDashBoardStore){}

    canDeactivate(
        component: unknown,
        currentRoute: ActivatedRouteSnapshot,
        currentState: RouterStateSnapshot,
        nextState?: RouterStateSnapshot
    ): boolean {
        const navigationAwayFromAdmin = nextState ? !nextState.url.startsWith('/admin') : false;
        if (navigationAwayFromAdmin) {
            this.adminStore.clearStore();
            console.log('Navigating away from /admin - clearing admin store');
        }
        return true;
    }
}