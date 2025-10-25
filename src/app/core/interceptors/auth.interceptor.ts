/*
Interceptors “intercept” every HTTP request or response.
You can modify requests (like adding Authorization headers) or handle responses globally (like catching errors).
*/

import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest , HttpHandler, HttpEvent } from '@angular/common/http';
import { AuthStore } from '../shared/auth/uiStore/AuthStore';
import { catchError, Observable } from 'rxjs';
import { TokenStorage } from '../shared/TokenStorage';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthEvents } from '../events/auth-events';

@Injectable(
    { providedIn: 'root' } // This ensures the interceptor is available application-wide
)
export class AuthInterceptor implements HttpInterceptor {
    constructor(private authStore: AuthStore , private authEvent : AuthEvents) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>{
        const session = this.authStore.session();
        let token ;
        if (session.status !== 'authenticated'){
            token = TokenStorage.get();
        }else{
            token = session.token;
        }
          // ✅ Skip external APIs
        if (!req.url.startsWith('http://127.0.0.1:8000') && req.url.includes('/login')) {
            return next.handle(req);
        }

        let clonedRequest;
        if (token){
            clonedRequest = req.clone({
                setHeaders: {Authorization: `Bearer ${token}`}
            })
        } else {
            clonedRequest = req;
        }



        return next.handle(clonedRequest).pipe(
            catchError((err :HttpErrorResponse)=>{
                if (err.status === 401) {
                    // token expired → clear session + redirect
                    console.log('Token expired or unauthorized. Redirecting to login...');
                    this.authEvent.emitLogout("timeout");
                    TokenStorage.clear();
                    this.authStore.clearSession();
                }
                throw err;
            })
        );
       
    }

}