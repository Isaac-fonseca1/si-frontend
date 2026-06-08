"use client";

import { AlertTriangle, Sun, CalendarDays, CheckCircle2 } from "lucide-react";
import { Skeleton, EmptyState, Badge } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import { useAgenda, useToggleActivity } from "../hooks/use-activities";
import { ACTIVITY_TYPE_META } from "../config";
import type { Activity, ActivityScope } from "../types";

const SECTIONS: {
  scope: ActivityScope;
  title: string;
  icon: typeof Sun;
  tone: string;
}[] = [
  { scope: "overdue", title: "Atrasadas", icon: AlertTriangle, tone: "text-red-600" },
  { scope: "today", title: "Para hoje", icon: Sun, tone: "text-amber-600" },
  { scope: "upcoming", title: "Próximas", icon: CalendarDays, tone: "text-blue-600" },
];

export function AgendaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Agenda</h1>
        <p className="text-sm text-slate-500">
          Suas tarefas e follow-ups organizados por prazo.
        </p>
      </header>

      <div className="space-y-6">
        {SECTIONS.map((s) => (
          <AgendaSection key={s.scope} {...s} />
        ))}
      </div>
    </div>
  );
}

function AgendaSection({
  scope,
  title,
  icon: Icon,
  tone,
}: {
  scope: ActivityScope;
  title: string;
  icon: typeof Sun;
  tone: string;
}) {
  const { data: items = [], isLoading } = useAgenda(scope);

  return (
    <section>
      <div className="mb-2 flex items-center gap-2">
        <Icon className={cn("h-5 w-5", tone)} />
        <h2 className="font-semibold text-slate-800">{title}</h2>
        {!isLoading && <Badge tone="slate">{items.length}</Badge>}
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-sm text-slate-400">
          Nada por aqui.
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((a) => (
            <AgendaItem key={a.id} activity={a} overdue={scope === "overdue"} />
          ))}
        </ul>
      )}
    </section>
  );
}

function AgendaItem({ activity, overdue }: { activity: Activity; overdue: boolean }) {
  const toggle = useToggleActivity();
  const meta = ACTIVITY_TYPE_META[activity.type];
  const Icon = meta.icon;
  const due = activity.dueAt ? new Date(activity.dueAt) : null;

  return (
    <li className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <button
        onClick={() => toggle.mutate(activity.id)}
        className="text-slate-300 transition hover:text-emerald-500"
        aria-label="Concluir"
        title="Concluir"
      >
        <CheckCircle2 className="h-5 w-5" />
      </button>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-800">{activity.title}</p>
        <p className="truncate text-xs text-slate-400">
          {activity.lead?.name}
          {due && (
            <span className={cn("ml-2", overdue && "font-medium text-red-600")}>
              {due.toLocaleString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </p>
      </div>
      <Badge tone="slate">{meta.label}</Badge>
    </li>
  );
}
