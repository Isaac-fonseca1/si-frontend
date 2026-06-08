"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { formatBRL } from "@/shared/lib/format";
import type { Stage } from "@/features/pipelines/types";
import type { Lead } from "../types";
import { SortableLeadCard } from "./lead-card";

export function KanbanColumn({
  stage,
  leads,
  onAdd,
  onCardClick,
}: {
  stage: Stage;
  leads: Lead[];
  onAdd: (stageId: string) => void;
  onCardClick: (lead: Lead) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id });
  const total = leads.reduce((s, l) => s + Number(l.budget ?? 0), 0);

  return (
    <section className="flex w-72 shrink-0 flex-col">
      {/* Cabeçalho */}
      <div className="mb-2 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: stage.color }}
          />
          <h3 className="text-sm font-semibold text-slate-700">{stage.name}</h3>
          <span className="rounded-full bg-slate-200/70 px-1.5 text-xs font-medium text-slate-500">
            {leads.length}
          </span>
        </div>
        <button
          onClick={() => onAdd(stage.id)}
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-brand-600"
          aria-label="Adicionar lead"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <p className="mb-2 px-1 text-xs text-slate-400">{formatBRL(total)}</p>

      {/* Área de drop */}
      <div
        ref={setNodeRef}
        className={cn(
          "flex min-h-32 flex-1 flex-col gap-2 rounded-2xl p-2 transition-colors",
          isOver ? "bg-brand-50 ring-2 ring-inset ring-brand-200" : "bg-slate-100/70",
        )}
      >
        <SortableContext
          items={leads.map((l) => l.id)}
          strategy={verticalListSortingStrategy}
        >
          {leads.map((lead) => (
            <SortableLeadCard
              key={lead.id}
              lead={lead}
              accent={stage.color}
              onClick={() => onCardClick(lead)}
            />
          ))}
        </SortableContext>

        {leads.length === 0 && (
          <button
            onClick={() => onAdd(stage.id)}
            className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 py-6 text-sm text-slate-400 transition hover:border-brand-400 hover:text-brand-600"
          >
            <Plus className="h-4 w-4" /> Adicionar
          </button>
        )}
      </div>
    </section>
  );
}
