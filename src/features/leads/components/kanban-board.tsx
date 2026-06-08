"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import type { Stage } from "@/features/pipelines/types";
import { useBoard, useMoveLead } from "../hooks/use-leads";
import type { Board, Lead } from "../types";
import { KanbanColumn } from "./kanban-column";
import { LeadCard } from "./lead-card";
import { KanbanSkeleton } from "./kanban-skeleton";

type ColumnsMap = Record<string, Lead[]>;

function toColumns(board?: Board): { stages: Stage[]; columns: ColumnsMap } {
  const stages = board?.columns.map((c) => c.stage) ?? [];
  const columns: ColumnsMap = {};
  board?.columns.forEach((c) => {
    columns[c.stage.id] = c.leads;
  });
  return { stages, columns };
}

export function KanbanBoard({
  pipelineId,
  onCardClick,
  onAdd,
}: {
  pipelineId?: string;
  onCardClick: (lead: Lead) => void;
  onAdd: (stageId: string) => void;
}) {
  const { data: board, isLoading } = useBoard(pipelineId);
  const moveLead = useMoveLead(pipelineId);

  const [{ stages, columns }, setState] = useState(() => toColumns(board));
  const [activeId, setActiveId] = useState<string | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    if (!draggingRef.current) setState(toColumns(board));
  }, [board]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const stageIds = useMemo(() => stages.map((s) => s.id), [stages]);

  const activeLead = useMemo(
    () =>
      activeId
        ? Object.values(columns).flat().find((l) => l.id === activeId) ?? null
        : null,
    [activeId, columns],
  );

  function containerOf(id: string): string | undefined {
    if (stageIds.includes(id)) return id;
    return stageIds.find((sid) => columns[sid]?.some((l) => l.id === id));
  }

  function handleDragStart(e: DragStartEvent) {
    draggingRef.current = true;
    setActiveId(e.active.id as string);
  }

  function handleDragOver(e: DragOverEvent) {
    const { active, over } = e;
    if (!over) return;
    const from = containerOf(active.id as string);
    const to = containerOf(over.id as string);
    if (!from || !to || from === to) return;

    setState((prev) => {
      const fromItems = prev.columns[from];
      const toItems = prev.columns[to];
      const lead = fromItems.find((l) => l.id === active.id);
      if (!lead) return prev;
      const overIsColumn = stageIds.includes(over.id as string);
      const overIndex = overIsColumn
        ? toItems.length
        : toItems.findIndex((l) => l.id === over.id);
      return {
        stages: prev.stages,
        columns: {
          ...prev.columns,
          [from]: fromItems.filter((l) => l.id !== active.id),
          [to]: [
            ...toItems.slice(0, overIndex),
            { ...lead, stageId: to },
            ...toItems.slice(overIndex),
          ],
        },
      };
    });
  }

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    draggingRef.current = false;
    setActiveId(null);
    if (!over) return;
    const container = containerOf(over.id as string) ?? containerOf(active.id as string);
    if (!container) return;

    setState((prev) => {
      const items = prev.columns[container];
      const oldIndex = items.findIndex((l) => l.id === active.id);
      const overIsColumn = stageIds.includes(over.id as string);
      const rawIndex = overIsColumn
        ? items.length - 1
        : items.findIndex((l) => l.id === over.id);
      const finalIndex = rawIndex < 0 ? items.length - 1 : rawIndex;

      moveLead.mutate({
        id: active.id as string,
        stageId: container,
        position: finalIndex,
      });

      return {
        stages: prev.stages,
        columns: {
          ...prev.columns,
          [container]: arrayMove(items, oldIndex, finalIndex),
        },
      };
    });
  }

  if (isLoading) return <KanbanSkeleton />;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto px-4 pb-4 thin-scroll">
        {stages.map((stage) => (
          <KanbanColumn
            key={stage.id}
            stage={stage}
            leads={columns[stage.id] ?? []}
            onAdd={onAdd}
            onCardClick={onCardClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeLead ? <LeadCard lead={activeLead} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
