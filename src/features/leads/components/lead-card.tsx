"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Home, Phone, Building, Flag, Clock, CheckSquare } from "lucide-react";
import { Avatar, Badge } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import { SOURCE_LABEL, PRIORITY_META } from "../config";
import type { Lead } from "../types";

interface LeadCardProps extends HTMLAttributes<HTMLDivElement> {
  lead: Lead;
  accent?: string;
  dragging?: boolean;
  overlay?: boolean;
}

/** Card apresentacional (board, DragOverlay e Storybook). */
export const LeadCard = forwardRef<HTMLDivElement, LeadCardProps>(
  ({ lead, accent, dragging, overlay, className, ...props }, ref) => {
    const color = accent ?? lead.stage?.color ?? "#64748b";
    const priority = PRIORITY_META[lead.priority];
    // "Rotting" calculado no backend (evita função impura no render).
    const { isRotting, daysInStage = 0 } = lead;
    const openTasks = lead.openTasks ?? 0;
    const overdueTasks = lead.overdueTasks ?? 0;
    const hasMeta = lead.tags.length > 0 || isRotting || openTasks > 0;

    return (
      <div
        ref={ref}
        className={cn(
          "group relative cursor-grab rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition active:cursor-grabbing",
          "hover:border-brand-300 hover:shadow-md",
          dragging && "opacity-40",
          overlay && "rotate-[2deg] cursor-grabbing shadow-xl ring-2 ring-brand-200",
          className,
        )}
        {...props}
      >
        <span
          className="absolute left-0 top-3 h-[calc(100%-1.5rem)] w-1 rounded-full"
          style={{ background: color }}
        />

        <div className="flex items-start gap-2.5 pl-2">
          <Avatar name={lead.name} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h4 className="truncate font-medium text-slate-900">{lead.name}</h4>
              <span title={`Prioridade ${priority.label}`}>
                <Flag
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: priority.color }}
                  fill={lead.priority === "HIGH" ? priority.color : "none"}
                />
              </span>
            </div>

            {lead.company && (
              <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
                <Building className="h-3 w-3 shrink-0" />
                <span className="truncate">{lead.company}</span>
              </p>
            )}

            {lead.property && (
              <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-400">
                <Home className="h-3 w-3 shrink-0" />
                <span className="truncate">{lead.property.title}</span>
              </p>
            )}

            {hasMeta && (
              <div className="mt-1.5 flex flex-wrap items-center gap-1">
                {openTasks > 0 && (
                  <Badge
                    tone={overdueTasks > 0 ? "red" : "slate"}
                    title={`${openTasks} tarefa(s) pendente(s)${overdueTasks > 0 ? `, ${overdueTasks} atrasada(s)` : ""}`}
                  >
                    <CheckSquare className="h-3 w-3" /> {openTasks}
                  </Badge>
                )}
                {isRotting && (
                  <Badge tone="amber" title={`Parado há ${daysInStage} dias`}>
                    <Clock className="h-3 w-3" /> {daysInStage}d parado
                  </Badge>
                )}
                {lead.tags.slice(0, 3).map((t) => (
                  <Badge key={t} tone="brand">
                    {t}
                  </Badge>
                ))}
              </div>
            )}

            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-sm font-semibold text-brand-600">
                {formatBRL(lead.budget)}
              </span>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Badge tone="slate">{SOURCE_LABEL[lead.source]}</Badge>
                {lead.phone && (
                  <span className="hidden items-center gap-1 sm:flex">
                    <Phone className="h-3 w-3" />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

LeadCard.displayName = "LeadCard";

/** Card conectado ao @dnd-kit (sortable). */
export function SortableLeadCard({
  lead,
  accent,
  onClick,
}: {
  lead: Lead;
  accent?: string;
  onClick: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: lead.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={onClick}
    >
      <LeadCard lead={lead} accent={accent} dragging={isDragging} />
    </div>
  );
}
