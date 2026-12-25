import { mockNotifications } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import type { Notification } from "../types/notification.types";

let localNotifications = [...mockNotifications];

export const notificationApi = {
  async list(): Promise<Notification[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<Notification[]>("/notifications");
    }
    return [...localNotifications];
  },

  async markRead(id: UUID): Promise<void> {
    if (!APP_CONFIG.useMockData) {
      await apiClient.patch(`/notifications/${id}/read`);
      return;
    }
    localNotifications = localNotifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n,
    );
  },

  async markAllRead(): Promise<void> {
    if (!APP_CONFIG.useMockData) {
      await apiClient.patch("/notifications/read-all");
      return;
    }
    localNotifications = localNotifications.map((n) => ({
      ...n,
      isRead: true,
    }));
  },
};
