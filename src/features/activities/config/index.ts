import { Phone, Mail, Users, Home, CheckSquare, type LucideIcon } from "lucide-react";
import type { ActivityType } from "../types";

export const ACTIVITY_TYPE_META: Record<
  ActivityType,
  { label: string; icon: LucideIcon }
> = {
  CALL: { label: "Ligação", icon: Phone },
  EMAIL: { label: "E-mail", icon: Mail },
  MEETING: { label: "Reunião", icon: Users },
  VISIT: { label: "Visita", icon: Home },
  TASK: { label: "Tarefa", icon: CheckSquare },
};
