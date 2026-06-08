"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { toast, toastError } from "@/shared/lib/notify";
import { activitiesApi } from "../api/activities.api";
import type { ActivityInput, ActivityScope } from "../types";

export function useLeadActivities(leadId?: string) {
  return useQuery({
    queryKey: queryKeys.activitiesByLead(leadId ?? ""),
    queryFn: () => activitiesApi.byLead(leadId!),
    enabled: !!leadId,
  });
}

export function useAgenda(scope: ActivityScope) {
  return useQuery({
    queryKey: queryKeys.activitiesByScope(scope),
    queryFn: () => activitiesApi.byScope(scope),
  });
}

/** Invalida atividades + leads (os contadores de tarefa no card mudam). */
function useInvalidate() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: ["activities"] });
    qc.invalidateQueries({ queryKey: ["leads"] });
  };
}

export function useCreateActivity() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (data: ActivityInput) => activitiesApi.create(data),
    onSuccess: () => {
      invalidate();
      toast.success("Atividade criada");
    },
    onError: (e) => toastError(e, "Não foi possível criar a atividade."),
  });
}

export function useToggleActivity() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => activitiesApi.toggle(id),
    onSuccess: (a) => {
      invalidate();
      toast.success(a.done ? "Tarefa concluída ✓" : "Tarefa reaberta");
    },
    onError: (e) => toastError(e, "Não foi possível atualizar a tarefa."),
  });
}

export function useDeleteActivity() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => activitiesApi.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Atividade excluída");
    },
    onError: (e) => toastError(e, "Não foi possível excluir a atividade."),
  });
}
