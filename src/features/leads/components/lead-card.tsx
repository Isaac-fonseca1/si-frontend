"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Home, Phone } from "lucide-react";
import { Avatar, Badge } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import { SOURCE_LABEL, STATUS_META, type Lead } from "../types";

interface LeadCardProps extends HTMLAttributes<HTMLDivElement> {
  lead: Lead;
  dragging?: boolean;
  overlay?: boolean;
}

/** Card apresentacional (reutilizado no board, no DragOverlay e no Storybook). */
export const LeadCard = forwardRef<HTMLDivElement, LeadCardProps>(
  ({ lead, dragging, overlay, className, ...props }, ref) => {
    const meta = STATUS_META[lead.status];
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
        {/* Faixa de status */}
        <span
          className="absolute left-0 top-3 h-[calc(100%-1.5rem)] w-1 rounded-full"
          style={{ background: meta.accent }}
        />

        <div className="flex items-start gap-2.5 pl-2">
          <Avatar name={lead.name} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h4 className="truncate font-medium text-slate-900">{lead.name}</h4>
              <Badge tone={meta.tone} className="shrink-0">
                {SOURCE_LABEL[lead.source]}
              </Badge>
            </div>

            {lead.property && (
              <p className="mt-1 flex items-center gap-1 truncate text-xs text-slate-500">
                <Home className="h-3 w-3 shrink-0" />
                <span className="truncate">{lead.property.title}</span>
              </p>
            )}

            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-sm font-semibold text-brand-600">
                {formatBRL(lead.budget)}
              </span>
              {lead.phone && (
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Phone className="h-3 w-3" />
                  {lead.phone}
                </span>
              )}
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
  onClick,
}: {
  lead: Lead;
  onClick: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={onClick}
    >
      <LeadCard lead={lead} dragging={isDragging} />
    </div>
  );
}
