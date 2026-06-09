import { http } from "@/shared/api/http";
import type { AutomationInput, AutomationRule } from "../types";

export const automationsApi = {
  list: () => http<AutomationRule[]>("/automations"),
  create: (data: AutomationInput) =>
    http<AutomationRule>("/automations", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<AutomationInput>) =>
    http<AutomationRule>(`/automations/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  remove: (id: string) =>
    http<{ deleted: boolean }>(`/automations/${id}`, { method: "DELETE" }),
};
