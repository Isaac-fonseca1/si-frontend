"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  STATUS_ORDER,
  STATUS_LABEL,
  STATUS_ACCENT,
  formatBRL,
  type Board,
  type Lead,
  type LeadStatus,
} from "@/lib/types";
import { LeadCard } from "./LeadCard";
import { LeadModal } from "./LeadModal";

type Columns = Record<LeadStatus, Lead[]>;

function toColumns(board: Board): Columns {
  const cols = {} as Columns;
  for (const status of STATUS_ORDER) cols[status] = [];
  for (const c of board.columns) cols[c.status] = c.leads;
  return cols;
}

export function KanbanBoard() {
  const [columns, setColumns] = useState<Columns | null>(null);
  const [error, setError] = useState("");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<LeadStatus | null>(null);
  const [modal, setModal] = useState<
    { mode: "create"; status: LeadStatus } | { mode: "edit"; lead: Lead } | null
  >(null);

  const load = useCallback(async () => {
    try {
      const board = await api.board();
      setColumns(toColumns(board));
    } catch {
      setError("Não foi possível carregar o funil.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /** Move otimista: reordena local e persiste; em caso de erro, recarrega. */
  const move = useCallback(
    async (leadId: string, toStatus: LeadStatus, toIndex: number) => {
      if (!columns) return;

      const fromStatus = (Object.keys(columns) as LeadStatus[]).find((s) =>
        columns[s].some((l) => l.id === leadId),
      );
      if (!fromStatus) return;

      const lead = columns[fromStatus].find((l) => l.id === leadId)!;
      if (fromStatus === toStatus) {
        const currentIndex = columns[fromStatus].findIndex(
          (l) => l.id === leadId,
        );
        if (currentIndex === toIndex) return;
      }

      const next: Columns = { ...columns };
      next[fromStatus] = columns[fromStatus].filter((l) => l.id !== leadId);
      const target =
        fromStatus === toStatus ? next[fromStatus] : [...columns[toStatus]];
      const insertAt = Math.min(toIndex, target.length);
      target.splice(insertAt, 0, { ...lead, status: toStatus });
      next[toStatus] = target;
      setColumns(next);

      try {
        await api.moveLead(leadId, toStatus, insertAt);
      } catch {
        setError("Falha ao mover o lead. Recarregando…");
        load();
      }
    },
    [columns, load],
  );

  if (error && !columns)
    return <p className="p-8 text-center text-red-600">{error}</p>;
  if (!columns)
    return <p className="p-8 text-center text-slate-400">Carregando funil…</p>;

  return (
    <>
      <div className="flex gap-4 overflow-x-auto p-4 thin-scroll">
        {STATUS_ORDER.map((status) => {
          const leads = columns[status];
          const total = leads.reduce((s, l) => s + (l.budget ?? 0), 0);
          return (
            <section
              key={status}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(status);
              }}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverCol(null);
                if (draggingId) move(draggingId, status, leads.length);
                setDraggingId(null);
              }}
              className={`flex w-72 shrink-0 flex-col rounded-2xl bg-slate-100/70 ${
                dragOverCol === status ? "drop-active" : ""
              }`}
            >
              {/* Cabeçalho da coluna */}
              <div className="flex items-center justify-between px-3 pt-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: STATUS_ACCENT[status] }}
                  />
                  <h3 className="text-sm font-semibold text-slate-700">
                    {STATUS_LABEL[status]}
                  </h3>
                  <span className="rounded-full bg-white px-2 text-xs text-slate-500">
                    {leads.length}
                  </span>
                </div>
              </div>
              <p className="px-3 text-xs text-slate-400">{formatBRL(total)}</p>

              {/* Cards */}
              <div className="flex max-h-[calc(100vh-220px)] flex-col gap-2 overflow-y-auto p-3 thin-scroll">
                {leads.map((lead, index) => (
                  <div
                    key={lead.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setDragOverCol(null);
                      if (draggingId) move(draggingId, status, index);
                      setDraggingId(null);
                    }}
                  >
                    <LeadCard
                      lead={lead}
                      dragging={draggingId === lead.id}
                      onDragStart={() => setDraggingId(lead.id)}
                      onClick={() => setModal({ mode: "edit", lead })}
                    />
                  </div>
                ))}

                <button
                  onClick={() => setModal({ mode: "create", status })}
                  className="rounded-xl border border-dashed border-slate-300 py-2 text-sm text-slate-400 transition hover:border-brand-400 hover:text-brand-600"
                >
                  + Adicionar lead
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {modal && (
        <LeadModal
          initial={modal.mode === "edit" ? modal.lead : undefined}
          defaultStatus={modal.mode === "create" ? modal.status : undefined}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            load();
          }}
        />
      )}
    </>
  );
}
