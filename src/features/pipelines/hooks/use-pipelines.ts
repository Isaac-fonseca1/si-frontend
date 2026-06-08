"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { toast, toastError } from "@/shared/lib/notify";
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
    onSuccess: () => {
      invalidate();
      toast.success("Pipeline criado");
    },
    onError: (e) => toastError(e, "Não foi possível criar o pipeline."),
  });
  const updatePipeline = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name?: string; description?: string; isDefault?: boolean };
    }) => pipelinesApi.update(id, data),
    onSuccess: () => {
      invalidate();
      toast.success("Pipeline atualizado");
    },
    onError: (e) => toastError(e, "Não foi possível atualizar o pipeline."),
  });
  const removePipeline = useMutation({
    mutationFn: (id: string) => pipelinesApi.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Pipeline excluído");
    },
    onError: (e) => toastError(e, "Não foi possível excluir o pipeline."),
  });

  return { createPipeline, updatePipeline, removePipeline };
}

export function useStageMutations() {
  const invalidate = useInvalidatePipelines();

  const addStage = useMutation({
    mutationFn: ({ pipelineId, data }: { pipelineId: string; data: CreateStageInput }) =>
      pipelinesApi.addStage(pipelineId, data),
    onSuccess: () => {
      invalidate();
      toast.success("Etapa adicionada");
    },
    onError: (e) => toastError(e, "Não foi possível adicionar a etapa."),
  });
  const updateStage = useMutation({
    mutationFn: ({ stageId, data }: { stageId: string; data: UpdateStageInput }) =>
      pipelinesApi.updateStage(stageId, data),
    onSuccess: () => {
      invalidate();
      toast.success("Etapa atualizada");
    },
    onError: (e) => toastError(e, "Não foi possível atualizar a etapa."),
  });
  const removeStage = useMutation({
    mutationFn: (stageId: string) => pipelinesApi.removeStage(stageId),
    onSuccess: () => {
      invalidate();
      toast.success("Etapa excluída");
    },
    onError: (e) => toastError(e, "Não foi possível excluir a etapa."),
  });
  const reorderStages = useMutation({
    mutationFn: ({ pipelineId, stageIds }: { pipelineId: string; stageIds: string[] }) =>
      pipelinesApi.reorderStages(pipelineId, stageIds),
    // reorder dispara a cada arraste → só avisa em caso de erro
    onSuccess: invalidate,
    onError: (e) => toastError(e, "Não foi possível reordenar as etapas."),
  });

  return { addStage, updateStage, removeStage, reorderStages };
}
