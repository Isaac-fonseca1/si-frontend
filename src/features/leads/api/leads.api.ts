import { http, qs } from "@/shared/api/http";
import type { Board, Lead, LeadInput, Stats } from "../types";

export const leadsApi = {
  board: (pipelineId?: string) =>
    http<Board>(`/leads/board${qs({ pipelineId })}`),
  stats: (pipelineId?: string) =>
    http<Stats>(`/leads/stats${qs({ pipelineId })}`),
  create: (data: LeadInput) =>
    http<Lead>("/leads", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: LeadInput) =>
    http<Lead>(`/leads/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  move: (id: string, stageId: string, position: number) =>
    http<Lead>(`/leads/${id}/move`, {
      method: "PATCH",
      body: JSON.stringify({ stageId, position }),
    }),
  remove: (id: string) =>
    http<{ deleted: boolean }>(`/leads/${id}`, { method: "DELETE" }),
};
