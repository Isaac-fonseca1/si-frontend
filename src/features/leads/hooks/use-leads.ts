"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { toast, toastError } from "@/shared/lib/notify";
import { leadsApi } from "../api/leads.api";
import type { Board, LeadInput } from "../types";

export function useBoard(pipelineId?: string) {
  return useQuery({
    queryKey: queryKeys.board(pipelineId),
    queryFn: () => leadsApi.board(pipelineId),
  });
}

export function useStats(pipelineId?: string) {
  return useQuery({
    queryKey: queryKeys.stats(pipelineId),
    queryFn: () => leadsApi.stats(pipelineId),
  });
}

/** Invalida todas as queries de leads (board + stats de qualquer pipeline). */
function useInvalidate() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: ["leads"] });
}

export function useCreateLead() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: leadsApi.create,
    onSuccess: () => {
      invalidate();
      toast.success("Negócio criado");
    },
    onError: (e) => toastError(e, "Não foi possível criar o negócio."),
  });
}

export function useUpdateLead() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: LeadInput }) =>
      leadsApi.update(id, data),
    onSuccess: () => {
      invalidate();
      toast.success("Negócio atualizado");
    },
    onError: (e) => toastError(e, "Não foi possível salvar o negócio."),
  });
}

export function useDeleteLead() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => leadsApi.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Negócio excluído");
    },
    onError: (e) => toastError(e, "Não foi possível excluir o negócio."),
  });
}

export function useImportLeads() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (rows: Record<string, unknown>[]) => leadsApi.import(rows),
    onSuccess: (res) => {
      invalidate();
      toast.success(
        `${res.created} lead(s) importado(s)${res.skipped ? `, ${res.skipped} ignorado(s)` : ""}`,
      );
    },
    onError: (e) => toastError(e, "Falha ao importar."),
  });
}

/** Move um lead com atualização OTIMISTA do board do pipeline atual. */
export function useMoveLead(pipelineId?: string) {
  const qc = useQueryClient();
  const key = queryKeys.board(pipelineId);

  return useMutation({
    mutationFn: ({
      id,
      stageId,
      position,
    }: {
      id: string;
      stageId: string;
      position: number;
    }) => leadsApi.move(id, stageId, position),

    onMutate: async ({ id, stageId, position }) => {
      await qc.cancelQueries({ queryKey: key });
      const previous = qc.getQueryData<Board>(key);
      if (previous) {
        qc.setQueryData<Board>(key, moveInBoard(previous, id, stageId, position));
      }
      return { previous };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous);
      toast.error("Não foi possível mover. Alteração revertida.");
    },
    onSuccess: (lead) => {
      // toast curto e discreto — dispara a cada movimentação
      toast.success(`Movido para ${lead.stage?.name ?? "outra etapa"}`, {
        duration: 1500,
      });
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

/** Recalcula o board movendo o lead para (stageId, position). Puro. */
function moveInBoard(
  board: Board,
  id: string,
  toStageId: string,
  toPosition: number,
): Board {
  const all = board.columns.flatMap((c) => c.leads);
  const lead = all.find((l) => l.id === id);
  if (!lead) return board;

  return {
    ...board,
    columns: board.columns.map((col) => {
      const without = col.leads.filter((l) => l.id !== id);
      if (col.stage.id !== toStageId) return { ...col, leads: without };
      const next = [...without];
      next.splice(Math.min(toPosition, next.length), 0, {
        ...lead,
        stageId: toStageId,
      });
      return { ...col, leads: next };
    }),
  };
}
