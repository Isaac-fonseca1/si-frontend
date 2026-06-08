import { http } from "@/shared/api/http";
import type { Board, Lead, LeadInput, LeadStatus, Stats } from "../types";

export const leadsApi = {
  board: () => http<Board>("/leads/board"),
  stats: () => http<Stats>("/leads/stats"),
  create: (data: LeadInput) =>
    http<Lead>("/leads", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: LeadInput) =>
    http<Lead>(`/leads/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  move: (id: string, status: LeadStatus, position: number) =>
    http<Lead>(`/leads/${id}/move`, {
      method: "PATCH",
      body: JSON.stringify({ status, position }),
    }),
  remove: (id: string) =>
    http<{ deleted: boolean }>(`/leads/${id}`, { method: "DELETE" }),
};
