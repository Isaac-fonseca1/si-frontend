"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { pipelinesApi } from "../api/pipelines.api";
import type { CreateStageInput, UpdateStageInput } from "../types";

export function usePipelines() {
  return useQuery({ queryKey: queryKeys.pipelines, queryFn: pipelinesApi.list });
}

/** Invalida pipelines + board + stats após mudanças estruturais. */
function useInvalidatePipelines() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: queryKeys.pipelines });
    qc.invalidateQueries({ queryKey: ["leads"] });
  };
}

export function usePipelineMutations() {
  const invalidate = useInvalidatePipelines();

  const createPipeline = useMutation({
    mutationFn: (name: string) => pipelinesApi.create(name),
    onSuccess: invalidate,
  });
  const updatePipeline = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { name?: string; isDefault?: boolean } }) =>
      pipelinesApi.update(id, data),
    onSuccess: invalidate,
  });
  const removePipeline = useMutation({
    mutationFn: (id: string) => pipelinesApi.remove(id),
    onSuccess: invalidate,
  });

  return { createPipeline, updatePipeline, removePipeline };
}

export function useStageMutations() {
  const invalidate = useInvalidatePipelines();

  const addStage = useMutation({
    mutationFn: ({ pipelineId, data }: { pipelineId: string; data: CreateStageInput }) =>
      pipelinesApi.addStage(pipelineId, data),
    onSuccess: invalidate,
  });
  const updateStage = useMutation({
    mutationFn: ({ stageId, data }: { stageId: string; data: UpdateStageInput }) =>
      pipelinesApi.updateStage(stageId, data),
    onSuccess: invalidate,
  });
  const removeStage = useMutation({
    mutationFn: (stageId: string) => pipelinesApi.removeStage(stageId),
    onSuccess: invalidate,
  });
  const reorderStages = useMutation({
    mutationFn: ({ pipelineId, stageIds }: { pipelineId: string; stageIds: string[] }) =>
      pipelinesApi.reorderStages(pipelineId, stageIds),
    onSuccess: invalidate,
  });

  return { addStage, updateStage, removeStage, reorderStages };
}
