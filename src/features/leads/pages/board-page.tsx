"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, LayoutGrid, List, Settings2, Upload } from "lucide-react";
import { Button, Select } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import { usePipelines } from "@/features/pipelines/hooks/use-pipelines";
import { BoardStats } from "../components/board-stats";
import { KanbanBoard } from "../components/kanban-board";
import { LeadsTable } from "../components/leads-table";
import { LeadsTableSkeleton } from "../components/leads-table-skeleton";
import { LeadModal } from "../components/lead-modal";
import { ImportLeadsModal } from "../components/import-leads-modal";
import { useBoard } from "../hooks/use-leads";
import type { Lead } from "../types";

type View = "kanban" | "list";
type ModalState =
  | { open: false }
  | { open: true; lead?: Lead; stageId?: string };

export function BoardPage() {
  const { data: pipelines = [] } = usePipelines();
  const [pipelineId, setPipelineId] = useState<string | undefined>();
  const [view, setView] = useState<View>("kanban");
  const [modal, setModal] = useState<ModalState>({ open: false });
  const [importOpen, setImportOpen] = useState(false);

  // Seleciona o pipeline padrão assim que a lista carrega.
  useEffect(() => {
    if (!pipelineId && pipelines.length) {
      setPipelineId((pipelines.find((p) => p.isDefault) ?? pipelines[0]).id);
    }
  }, [pipelines, pipelineId]);

  const stages = useMemo(
    () => pipelines.find((p) => p.id === pipelineId)?.stages ?? [],
    [pipelines, pipelineId],
  );

  const { data: board, isLoading: boardLoading } = useBoard(pipelineId);
  const flatLeads = useMemo(
    () => board?.columns.flatMap((c) => c.leads) ?? [],
    [board],
  );

  return (
    <div className="flex h-screen flex-col">
      <header className="space-y-4 px-4 pt-6 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">Funil</h1>
            {/* Seletor de pipeline */}
            <Select
              size="sm"
              value={pipelineId ?? ""}
              onChange={setPipelineId}
              options={pipelines.map((p) => ({ value: p.id, label: p.name }))}
              className="w-52"
            />
            <Link
              href="/settings"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand-600"
              title="Gerenciar pipelines e etapas"
            >
              <Settings2 className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/* Toggle de visualização */}
            <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
              <ViewButton active={view === "kanban"} onClick={() => setView("kanban")} icon={LayoutGrid} label="Kanban" />
              <ViewButton active={view === "list"} onClick={() => setView("list")} icon={List} label="Lista" />
            </div>
            <Button variant="secondary" onClick={() => setImportOpen(true)}>
              <Upload className="h-4 w-4" /> Importar
            </Button>
            <Button onClick={() => setModal({ open: true })}>
              <Plus className="h-4 w-4" /> Novo negócio
            </Button>
          </div>
        </div>

        <BoardStats pipelineId={pipelineId} />
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto pt-4">
        {view === "kanban" ? (
          <KanbanBoard
            pipelineId={pipelineId}
            onCardClick={(lead) => setModal({ open: true, lead })}
            onAdd={(stageId) => setModal({ open: true, stageId })}
          />
        ) : boardLoading ? (
          <LeadsTableSkeleton />
        ) : (
          <LeadsTable
            leads={flatLeads}
            onRowClick={(lead) => setModal({ open: true, lead })}
          />
        )}
      </div>

      <LeadModal
        open={modal.open}
        lead={modal.open ? modal.lead : undefined}
        defaultStageId={modal.open ? modal.stageId : undefined}
        stages={stages}
        onClose={() => setModal({ open: false })}
      />

      <ImportLeadsModal open={importOpen} onClose={() => setImportOpen(false)} />
    </div>
  );
}

function ViewButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof LayoutGrid;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition",
        active ? "bg-brand-600 text-white" : "text-slate-500 hover:text-slate-700",
      )}
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}
