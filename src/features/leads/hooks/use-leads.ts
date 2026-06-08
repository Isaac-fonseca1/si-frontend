"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { leadsApi } from "../api/leads.api";
import { STATUS_ORDER, type Board, type Lead, type LeadStatus } from "../types";

export function useBoard() {
  return useQuery({ queryKey: queryKeys.board, queryFn: leadsApi.board });
}

export function useStats() {
  return useQuery({ queryKey: queryKeys.stats, queryFn: leadsApi.stats });
}

/** Invalida board + stats após qualquer escrita. */
function useInvalidate() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: queryKeys.board });
    qc.invalidateQueries({ queryKey: queryKeys.stats });
  };
}

export function useCreateLead() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: leadsApi.create,
    onSuccess: invalidate,
  });
}

export function useUpdateLead() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof leadsApi.update>[1] }) =>
      leadsApi.update(id, data),
    onSuccess: invalidate,
  });
}

export function useDeleteLead() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => leadsApi.remove(id),
    onSuccess: invalidate,
  });
}

/**
 * Move um lead com atualização OTIMISTA do cache do board:
 * o card pula de coluna instantaneamente; em erro, faz rollback.
 */
export function useMoveLead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
      position,
    }: {
      id: string;
      status: LeadStatus;
      position: number;
    }) => leadsApi.move(id, status, position),

    onMutate: async ({ id, status, position }) => {
      await qc.cancelQueries({ queryKey: queryKeys.board });
      const previous = qc.getQueryData<Board>(queryKeys.board);
      if (previous) {
        qc.setQueryData<Board>(queryKeys.board, moveInBoard(previous, id, status, position));
      }
      return { previous };
    },

    onError: (_e, _v, ctx) => {
      if (ctx?.previous) qc.setQueryData(queryKeys.board, ctx.previous);
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: queryKeys.board });
      qc.invalidateQueries({ queryKey: queryKeys.stats });
    },
  });
}

/** Recalcula o board movendo o lead para (status, position). Puro. */
function moveInBoard(
  board: Board,
  id: string,
  toStatus: LeadStatus,
  toPosition: number,
): Board {
  const flat = board.columns.flatMap((c) => c.leads);
  const lead = flat.find((l) => l.id === id);
  if (!lead) return board;

  const byStatus = new Map<LeadStatus, Lead[]>();
  for (const s of STATUS_ORDER) byStatus.set(s, []);
  for (const l of flat) {
    if (l.id === id) continue;
    byStatus.get(l.status)!.push(l);
  }
  const target = byStatus.get(toStatus)!;
  target.splice(Math.min(toPosition, target.length), 0, { ...lead, status: toStatus });

  return {
    columns: STATUS_ORDER.map((status) => ({
      status,
      leads: byStatus.get(status)!,
    })),
  };
}
