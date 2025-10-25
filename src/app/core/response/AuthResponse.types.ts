
import { ActiveProfile } from "../shared/models/models";
import { User } from "../shared/models/models";


export interface LoginResponse {
  message: string;
  data: {
    user: User;
    activeProfile: ActiveProfile;
    token: string; // Keep in memory only
  }

}

export interface MeResponse {
  message: string;
  data: {
    user: User;
    activeProfile: ActiveProfile;
  }

}