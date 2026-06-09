import { http } from "@/shared/api/http";
import type { Notification } from "../types";

export const notificationsApi = {
  list: () => http<Notification[]>("/notifications"),
  unreadCount: () => http<{ count: number }>("/notifications/unread-count"),
  markRead: (id: string) =>
    http(`/notifications/${id}/read`, { method: "PATCH" }),
  markAllRead: () => http("/notifications/read-all", { method: "PATCH" }),
};
