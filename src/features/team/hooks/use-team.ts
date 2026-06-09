"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { toast, toastError } from "@/shared/lib/notify";
import { teamApi } from "../api/team.api";
import type { CreateMemberInput } from "../types";

export function useUsers() {
  return useQuery({ queryKey: queryKeys.users, queryFn: teamApi.list });
}

export function useCreateMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateMemberInput) => teamApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users });
      toast.success("Membro adicionado");
    },
    onError: (e) => toastError(e, "Não foi possível adicionar o membro."),
  });
}
