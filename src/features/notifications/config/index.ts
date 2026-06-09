import { Trophy, Zap, CheckSquare, Bell, type LucideIcon } from "lucide-react";
import type { NotificationType } from "../types";

export const NOTIFICATION_META: Record<
  NotificationType,
  { icon: LucideIcon; color: string; bg: string }
> = {
  DEAL_WON: { icon: Trophy, color: "#10b981", bg: "bg-emerald-100" },
  AUTOMATION: { icon: Zap, color: "#8b5cf6", bg: "bg-violet-100" },
  TASK: { icon: CheckSquare, color: "#f59e0b", bg: "bg-amber-100" },
  SYSTEM: { icon: Bell, color: "#64748b", bg: "bg-slate-100" },
};
