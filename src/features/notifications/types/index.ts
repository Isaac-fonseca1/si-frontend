export type NotificationType = "DEAL_WON" | "AUTOMATION" | "TASK" | "SYSTEM";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string | null;
  link?: string | null;
  read: boolean;
  createdAt: string;
}
