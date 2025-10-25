
import { NotificationPort } from "../port/NotificationPort";
import { AnyNotification } from "../models/models";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import { fetchNotificationsResponse } from "./Responses.types";
import { mapToApiError } from "../../../../response/ApiResponse.types";
import { Inject, Injectable } from "@angular/core";

@Injectable({'providedIn': 'root'})
export class NotificationAdapter implements NotificationPort {
  private baseUrl = "http://localhost:8000/api/v1/shared/notifications";

  constructor(private http: HttpClient) {}

  async fetchNotifications(): Promise<AnyNotification[]> {
    try {
      const response = await firstValueFrom(this.http.get<fetchNotificationsResponse>(this.baseUrl));
      return response.data;
    } catch (error) {
      throw mapToApiError(error);
    }
  }

  async markAsRead(userNotificationId: string): Promise<void> {
    try {
      await firstValueFrom(this.http.patch(`${this.baseUrl}/read`, { userNotificationId }));
    } catch (error) {
      throw mapToApiError(error);
    }
  }

  async markAllAsRead(userId: string): Promise<void> {
    try {
      await firstValueFrom(this.http.patch(`${this.baseUrl}/readAll`, { userId }));
    } catch (error) {
      throw mapToApiError(error);
    }
  }

  onNotification(callback: (notif: AnyNotification) => void): void {
    // Placeholder for real-time subscription (WebSocket / SSE)
    console.warn("Real-time notifications not implemented yet");
  }

  disconnect(): void {
    // Placeholder for disconnect logic
    console.warn("Disconnect not implemented");
  }
}
