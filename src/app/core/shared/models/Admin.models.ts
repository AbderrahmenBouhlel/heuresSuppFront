import { User } from "./models";

export type AdminActiveProfile = { 
    kind: 'admin';
    adminId: string;
}


export type AdminData = {
    user: User;
    profile: AdminActiveProfile;
}

