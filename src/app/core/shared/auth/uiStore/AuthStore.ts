import { Injectable,Inject, signal, computed, CSP_NONCE } from "@angular/core";
import { Session } from "../../models/Session.models";
import { TeacherFullProfile } from "../../models/Teacher.models";
import { AdminData } from "../../models/Admin.models";
import { User } from "../../models/models";
import { AuthPort } from "../ports/AuthPort";
import { InjectionToken } from '@angular/core';
import { LoadState } from "../../models/models";
import { AuthEvents } from "../../../events/auth-events";


export const AUTH_PORT = new InjectionToken<AuthPort>('AUTH_PORT');


const UNAUTHENTICATED_SESSION:Session = {
    status: 'unauthenticated',
    user: undefined,
    activeProfile:undefined,
    token: undefined,
}
@Injectable({  providedIn: 'root'})
export class AuthStore {
    private sessionState = signal<Session>(UNAUTHENTICATED_SESSION);
    private lastError = signal<string | null>(null);
    public isLoggingIn = signal<boolean>(false);


    // for stores and cmpenent who want to be notified when user changes the add effect of this signal
    constructor(@Inject(AUTH_PORT) private auth: AuthPort, private authEvents :AuthEvents) {}



    readonly isAuthenticated = computed(()  => this.sessionState().status === 'authenticated');

    async login(email: string, password: string): Promise<void> { 
        if (this.isLoggingIn()) return;        // soft lock: ignore extra clicks
        this.clearSession()
        try {
            this.isLoggingIn.set(true);
            const sessionObj = await this.auth.login(email, password);
            this.sessionState.set(sessionObj);
            this.authEvents.emitLogin();
        } catch (e:any) {
            this.lastError.set(e?.message ?? 'Connexion impossible.');
            this.sessionState.set(UNAUTHENTICATED_SESSION);
            throw e;
        } finally {
            this.isLoggingIn.set(false);
        }
    }

    async logout() {
        try {
            this.clearSession();
            await this.auth.logout();
        } finally {
            this.authEvents.emitLogout('user');
        }
    }

    async init() : Promise<Session> { 
        this.clearSession()
        try {
            const sessionObj = await this.auth.init(); 
            this.sessionState.set(sessionObj);
            return sessionObj;
        } catch (err: any) {
            this.lastError.set(err?.message ?? 'Impossible de restaurer la session.');
                this.sessionState.set(UNAUTHENTICATED_SESSION)
            throw err;
        }
    }
    clearSession() {
        this.sessionState.set(UNAUTHENTICATED_SESSION);
        this.lastError.set(null);
    }


    readonly session = computed<Session>(() => this.sessionState());

    readonly currentUser = computed<User | null>(() => {
        const s = this.sessionState();
        return s?.user ?? null;
    });

    readonly teacher = computed<TeacherFullProfile | null>(() => {
        const s = this.sessionState();
        return (s && s.activeProfile?.kind === 'teacher' && s.user) 
            ? { user: s.user, profile: s.activeProfile } as TeacherFullProfile
            : null;
    });

    readonly admin = computed<AdminData | null>(() => {
        const s = this.sessionState();
        return (s && s.activeProfile?.kind === 'admin') 
            ? { user: s.user, profile: s.activeProfile } as AdminData
            : null;
    });
}