import { http, qs } from "@/shared/api/http";
import type { Activity, ActivityInput, ActivityScope } from "../types";

export const activitiesApi = {
  byLead: (leadId: string) =>
    http<Activity[]>(`/activities${qs({ leadId })}`),
  byScope: (scope: ActivityScope) =>
    http<Activity[]>(`/activities${qs({ scope })}`),
  create: (data: ActivityInput) =>
    http<Activity>("/activities", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<ActivityInput> & { done?: boolean }) =>
    http<Activity>(`/activities/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  toggle: (id: string) =>
    http<Activity>(`/activities/${id}/toggle`, { method: "PATCH" }),
  remove: (id: string) =>
    http<{ deleted: boolean }>(`/activities/${id}`, { method: "DELETE" }),
};
