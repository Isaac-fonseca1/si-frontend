"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/shared/ui";
import { BoardStats } from "@/features/leads/components/board-stats";
import { KanbanBoard } from "@/features/leads/components/kanban-board";
import { LeadModal } from "@/features/leads/components/lead-modal";
import type { Lead, LeadStatus } from "@/features/leads/types";

type ModalState =
  | { open: false }
  | { open: true; lead?: Lead; status?: LeadStatus };

export default function BoardPage() {
  const [modal, setModal] = useState<ModalState>({ open: false });

  return (
    <div className="flex h-screen flex-col">
      <header className="flex flex-wrap items-end justify-between gap-4 px-4 pb-5 pt-6 md:px-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Funil de Leads</h1>
          <p className="text-sm text-slate-500">
            Arraste os cards entre as colunas para mudar o estágio.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <BoardStats />
          <Button onClick={() => setModal({ open: true })}>
            <Plus className="h-4 w-4" /> Novo lead
          </Button>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <KanbanBoard
          onCardClick={(lead) => setModal({ open: true, lead })}
          onAdd={(status) => setModal({ open: true, status })}
        />
      </div>

      <LeadModal
        open={modal.open}
        lead={modal.open ? modal.lead : undefined}
        defaultStatus={modal.open ? modal.status : undefined}
        onClose={() => setModal({ open: false })}
      />
    </div>
  );
}
