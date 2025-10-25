
import { TeacherActiveProfile } from "./Teacher.models";
import { AdminActiveProfile } from "./Admin.models";

export type LoadState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };


  
export enum UserRoleEnum {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRoleEnum;
    avatar_url: string | null;
    last_login_at: string | null; 
}

export type ActiveProfile = TeacherActiveProfile | AdminActiveProfile | null;



// for overtime process management 

