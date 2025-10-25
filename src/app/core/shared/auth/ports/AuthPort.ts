import { Session } from "../../models/Session.models";

export interface AuthPort {
    init(): Promise<Session> ;                         // calls /me
    login(email: string, password: string): Promise<Session>; // calls /login
    logout(): Promise<Session>;                       // calls /logout
    // you already have Session in your store; port updates it internally
}