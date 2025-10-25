import { AuthPort } from "../ports/AuthPort";
import { Session } from "../../models/Session.models";
import { ActiveProfile } from "../../models/models";
import { User } from "../../models/models";
import { HttpClient } from "@angular/common/http";
import { LoginResponse, MeResponse } from "../../../response/AuthResponse.types";
import { firstValueFrom } from "rxjs";
import { Injectable } from "@angular/core";
import { ApiError,mapToApiError } from "../../../response/ApiResponse.types";
import { TokenStorage } from "../../TokenStorage";

@Injectable({
    providedIn: 'root'
  })
export class AuthAdapter implements AuthPort{

    constructor(private http: HttpClient) {}

    /* 
        response is of type MeResonse which looks like this:
        {
            "message": "User and active profile retrieved successfully.",
            "data": {
                "user": {
                    ....
                },
                "activeProfile": {
                    ... 
                }
            }
    */
    async init(): Promise<Session> {
        // First version: just pretend we're not logged in
        const token = TokenStorage.get();
        try{
            if (!token) throw new Error('No token found');
            const response = await firstValueFrom(
                this.http.get<MeResponse>('http://127.0.0.1:8000/api/v1/auth/me')
            )
            return { 
                ...response.data,
                token ,
                    status: 'authenticated'
            } as Session;

        }catch (e) {
            //TokenStorage.clear();
            throw mapToApiError(e); // surface network/server errors to the store
        }
    }

    async login(email: string, password: string): Promise<Session> {
        try {
            const response = await firstValueFrom(
                this.http.post<LoginResponse>('http://127.0.0.1:8000/api/v1/auth/login', { email, password })
            );
    
            const user: User = response.data.user;
            const activeProfile: ActiveProfile = response.data.activeProfile;
            if (response.data.token) TokenStorage.set(response.data.token) ;
    
            console.log('success' , response.data.token);
            return {
                status: 'authenticated',
                user,
                activeProfile,
                token: response.data.token 
            } as Session;

        } catch (error: unknown) {
           throw mapToApiError(error); // surface network/server errors to the store
        }
    }
    
    
    
    async logout(): Promise<Session> {
        // token will be added automaticlly by interceptor
        try {
            await firstValueFrom(this.http.get('http://127.0.0.1:8000/api/v1/auth/logout'));
            const sessionObj : Session = { status: 'unauthenticated', user: undefined, activeProfile: undefined };
            
            return sessionObj;
        } catch (error) {
            throw { 
                status: 'error',
                message: "error during logout",
                errors: { error: ["error during logout"] },
            } as ApiError; // surface network/server errors to the store
        } finally {
            TokenStorage.clear();
        }
    }
}