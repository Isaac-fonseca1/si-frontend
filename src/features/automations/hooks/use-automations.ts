"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { toast, toastError } from "@/shared/lib/notify";
import { automationsApi } from "../api/automations.api";
import type { AutomationInput } from "../types";

export function useAutomations() {
  return useQuery({
    queryKey: queryKeys.automations,
    queryFn: automationsApi.list,
  });
}

export function useAutomationMutations() {
  const qc = useQueryClient();
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.automations });

  const createAutomation = useMutation({
    mutationFn: (data: AutomationInput) => automationsApi.create(data),
    onSuccess: () => {
      invalidate();
      toast.success("Automação criada");
    },
    onError: (e) => toastError(e, "Não foi possível criar a automação."),
  });

  const updateAutomation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<AutomationInput> }) =>
      automationsApi.update(id, data),
    onSuccess: invalidate,
    onError: (e) => toastError(e, "Não foi possível atualizar."),
  });

  const removeAutomation = useMutation({
    mutationFn: (id: string) => automationsApi.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Automação excluída");
    },
    onError: (e) => toastError(e, "Não foi possível excluir."),
  });

  return { createAutomation, updateAutomation, removeAutomation };
}
