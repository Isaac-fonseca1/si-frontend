"use client";

import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { Button, useConfirm } from "@/shared/ui";
import { useStageMutations } from "../hooks/use-pipelines";
import type { Pipeline, UpdateStageInput } from "../types";
import { StageRow } from "./stage-row";

export function StageManager({ pipeline }: { pipeline: Pipeline }) {
  const confirm = useConfirm();
  const { addStage, updateStage, removeStage, reorderStages } = useStageMutations();
  const [newName, setNewName] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = pipeline.stages.map((s) => s.id);
    const oldIndex = ids.indexOf(active.id as string);
    const newIndex = ids.indexOf(over.id as string);
    reorderStages.mutate({
      pipelineId: pipeline.id,
      stageIds: arrayMove(ids, oldIndex, newIndex),
    });
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    addStage.mutate(
      { pipelineId: pipeline.id, data: { name: newName.trim() } },
      { onSuccess: () => setNewName("") },
    );
  }

  async function handleRemove(stageId: string) {
    const stage = pipeline.stages.find((s) => s.id === stageId);
    const ok = await confirm({
      title: "Excluir etapa",
      description: `A etapa "${stage?.name}" será removida.`,
      confirmText: "Excluir",
      danger: true,
    });
    if (ok) removeStage.mutate(stageId); // erro/sucesso via toast
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">Etapas</h3>
          <p className="text-xs text-slate-400">
            Arraste para reordenar. A categoria define como a etapa conta nas
            métricas.
          </p>
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext
          items={pipeline.stages.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {pipeline.stages.map((stage) => (
              <StageRow
                key={stage.id}
                stage={stage}
                onUpdate={(data: UpdateStageInput) =>
                  updateStage.mutate({ stageId: stage.id, data })
                }
                onRemove={() => handleRemove(stage.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <form onSubmit={handleAdd} className="flex gap-2 pt-1">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Nova etapa…"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
        <Button type="submit" variant="secondary" loading={addStage.isPending}>
          <Plus className="h-4 w-4" /> Adicionar
        </Button>
      </form>
    </div>
  );
}
