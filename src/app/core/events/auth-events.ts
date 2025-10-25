

// auth/auth-events.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export type LogoutReason = 'user' | 'unauthenticated' | 'timeout' | 'refresh-failed';

@Injectable({ providedIn: 'root' })
export class AuthEvents {
  readonly loggedIn$ = new Subject<void>();
  readonly loggedOut$ = new Subject<LogoutReason>();
  readonly tokenRefreshed$ = new Subject<void>();




  emitLogin() {
    this.loggedIn$.next();
  }
  emitLogout(reason: LogoutReason) {
    this.loggedOut$.next(reason);
  }
  emitTokenRefreshed() {
    this.tokenRefreshed$.next();
  }


  subscribeToLogins(callback: () => void) {
    return this.loggedIn$.subscribe(callback);
  }
  subscribeToLogouts(callback: (reason: LogoutReason) => void) {
    return this.loggedOut$.subscribe(callback);
  }
  subscribeToTokenRefreshes(callback: () => void) {
    return this.tokenRefreshed$.subscribe(callback);
  }
}