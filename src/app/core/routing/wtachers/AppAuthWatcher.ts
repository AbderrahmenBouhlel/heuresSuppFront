import { effect, inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AuthStore } from "../../shared/auth/uiStore/AuthStore";
import { AuthEvents } from "../../events/auth-events";
import { StoreRegistry } from "../../shared/stores/StoreRegistry";




@Injectable({ providedIn: 'root' })
export class AppAuthWatcher {
    router = inject(Router);
    authStore = inject(AuthStore);


    constructor(private authEvents :AuthEvents , private registry : StoreRegistry){
        this.authEvents.subscribeToLogouts((reason) => {
            this.registry.clearAll();
            this.router.navigate(['/login'], { queryParams: { sessionExpired: reason === 'timeout' } });
        });
        this.authEvents.subscribeToLogins(()=>{
            const session = this.authStore.session();
            if (session.status === 'authenticated') {
                const role = session.activeProfile?.kind
                switch (role) {
                    case 'teacher':
                        this.router.navigate(['/teacher']);
                        break;
                    case 'admin':
                        this.router.navigate(['/admin']);
                        break;
                    default:
                        this.router.navigate(['/login']);
                }
            }
        })
    }
}