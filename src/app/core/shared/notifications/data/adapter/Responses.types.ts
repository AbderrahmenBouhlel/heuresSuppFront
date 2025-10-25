import { AnyNotification } from "../models/models";


export interface fetchNotificationsResponse {
  message: string;
  data: AnyNotification[];
}


export interface markAsReadResponse {
    message: string;
}

export interface markAllAsReadResponse {
    message: string;
}