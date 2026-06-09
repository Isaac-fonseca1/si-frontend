"use client";

import { History } from "lucide-react";
import { Skeleton, EmptyState } from "@/shared/ui";
import { useLeadEvents } from "../hooks/use-lead-detail";
import { EVENT_META } from "../config";

export function LeadHistory({ leadId }: { leadId: string }) {
  const { data: events = [], isLoading } = useLeadEvents(leadId);

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <EmptyState icon={History} title="Sem histórico ainda" />
    );
  }

  return (
    <ol className="relative space-y-4 pl-6">
      {/* linha vertical da timeline */}
      <span className="absolute left-2.5 top-1 h-[calc(100%-0.5rem)] w-px bg-slate-200" />
      {events.map((ev) => {
        const meta = EVENT_META[ev.type];
        const Icon = meta.icon;
        return (
          <li key={ev.id} className="relative">
            <span
              className="absolute -left-6 flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-white"
              style={{ color: meta.color }}
            >
              <Icon className="h-4 w-4" />
            </span>
            <p className="text-sm text-slate-800">{ev.message}</p>
            <p className="text-xs text-slate-400">
              {ev.actor?.name && `${ev.actor.name} · `}
              {new Date(ev.createdAt).toLocaleString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
