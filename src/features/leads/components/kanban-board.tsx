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
import { useBoard, useMoveLead } from "../hooks/use-leads";
import {
  STATUS_ORDER,
  type Board,
  type Lead,
  type LeadStatus,
} from "../types";
import { KanbanColumn } from "./kanban-column";
import { LeadCard } from "./lead-card";
import { KanbanSkeleton } from "./kanban-skeleton";

type Columns = Record<LeadStatus, Lead[]>;

function buildColumns(board?: Board): Columns {
  const cols = {} as Columns;
  for (const s of STATUS_ORDER) cols[s] = [];
  board?.columns.forEach((c) => {
    cols[c.status] = c.leads;
  });
  return cols;
}

export function KanbanBoard({
  onCardClick,
  onAdd,
}: {
  onCardClick: (lead: Lead) => void;
  onAdd: (status: LeadStatus) => void;
}) {
  const { data: board, isLoading } = useBoard();
  const moveLead = useMoveLead();

  const [columns, setColumns] = useState<Columns>(() => buildColumns(board));
  const [activeId, setActiveId] = useState<string | null>(null);
  const draggingRef = useRef(false);

  // Sincroniza o estado local com o cache da query (exceto durante o arraste).
  useEffect(() => {
    if (!draggingRef.current) setColumns(buildColumns(board));
  }, [board]);

  const sensors = useSensors(
    // distância de ativação preserva o clique (abrir modal) sem disparar drag
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const activeLead = useMemo(
    () =>
      activeId
        ? Object.values(columns)
            .flat()
            .find((l) => l.id === activeId) ?? null
        : null,
    [activeId, columns],
  );

  /** Em qual coluna está o id (de card) — ou o próprio id se for uma coluna. */
  function containerOf(id: string): LeadStatus | undefined {
    if (STATUS_ORDER.includes(id as LeadStatus)) return id as LeadStatus;
    return STATUS_ORDER.find((s) => columns[s].some((l) => l.id === id));
  }

  function handleDragStart(e: DragStartEvent) {
    draggingRef.current = true;
    setActiveId(e.active.id as string);
  }

  // Move o card entre colunas em tempo real (preview).
  function handleDragOver(e: DragOverEvent) {
    const { active, over } = e;
    if (!over) return;
    const from = containerOf(active.id as string);
    const to = containerOf(over.id as string);
    if (!from || !to || from === to) return;

    setColumns((prev) => {
      const fromItems = prev[from];
      const toItems = prev[to];
      const lead = fromItems.find((l) => l.id === active.id);
      if (!lead) return prev;

      const overIsColumn = STATUS_ORDER.includes(over.id as LeadStatus);
      const overIndex = overIsColumn
        ? toItems.length
        : toItems.findIndex((l) => l.id === over.id);

      return {
        ...prev,
        [from]: fromItems.filter((l) => l.id !== active.id),
        [to]: [
          ...toItems.slice(0, overIndex),
          { ...lead, status: to },
          ...toItems.slice(overIndex),
        ],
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

    setColumns((prev) => {
      const items = prev[container];
      const oldIndex = items.findIndex((l) => l.id === active.id);
      const overIsColumn = STATUS_ORDER.includes(over.id as LeadStatus);
      const newIndex = overIsColumn
        ? items.length - 1
        : items.findIndex((l) => l.id === over.id);
      const finalIndex = newIndex < 0 ? items.length - 1 : newIndex;

      // Persiste (otimista no cache via hook).
      moveLead.mutate({
        id: active.id as string,
        status: container,
        position: finalIndex,
      });

      return { ...prev, [container]: arrayMove(items, oldIndex, finalIndex) };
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
        {STATUS_ORDER.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            leads={columns[status]}
            onAdd={onAdd}
            onCardClick={onCardClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeLead ? <LeadCard lead={activeLead} overlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
