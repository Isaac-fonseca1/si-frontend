import { http } from "@/shared/api/http";
import type {
  Pipeline,
  Stage,
  CreateStageInput,
  UpdateStageInput,
} from "../types";

export const pipelinesApi = {
  list: () => http<Pipeline[]>("/pipelines"),
  create: (name: string) =>
    http<Pipeline>("/pipelines", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),
  update: (
    id: string,
    data: { name?: string; description?: string; isDefault?: boolean },
  ) =>
    http<Pipeline>(`/pipelines/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  remove: (id: string) =>
    http<{ deleted: boolean }>(`/pipelines/${id}`, { method: "DELETE" }),

  addStage: (pipelineId: string, data: CreateStageInput) =>
    http<Stage>(`/pipelines/${pipelineId}/stages`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStage: (stageId: string, data: UpdateStageInput) =>
    http<Stage>(`/pipelines/stages/${stageId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  removeStage: (stageId: string) =>
    http<{ deleted: boolean }>(`/pipelines/stages/${stageId}`, {
      method: "DELETE",
    }),
  reorderStages: (pipelineId: string, stageIds: string[]) =>
    http<Pipeline>(`/pipelines/${pipelineId}/stages/reorder`, {
      method: "PATCH",
      body: JSON.stringify({ stageIds }),
    }),
};
