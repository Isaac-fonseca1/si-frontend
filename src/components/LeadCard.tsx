"use client";

import { formatBRL, SOURCE_LABEL, type Lead } from "@/lib/types";

export function LeadCard({
  lead,
  onClick,
  onDragStart,
  dragging,
}: {
  lead: Lead;
  onClick: () => void;
  onDragStart: (e: React.DragEvent) => void;
  dragging: boolean;
}) {
  return (
    <article
      draggable
      onDragStart={onDragStart}
      onClick={onClick}
      className={`group cursor-pointer rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-brand-300 hover:shadow-md ${
        dragging ? "opacity-40" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-medium text-slate-900">{lead.name}</h4>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
          {SOURCE_LABEL[lead.source]}
        </span>
      </div>

      {lead.property && (
        <p className="mt-1 truncate text-xs text-slate-500">
          🏠 {lead.property.title}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-600">
          {formatBRL(lead.budget)}
        </span>
        {lead.phone && (
          <span className="text-xs text-slate-400">{lead.phone}</span>
        )}
      </div>
    </article>
  );
}
