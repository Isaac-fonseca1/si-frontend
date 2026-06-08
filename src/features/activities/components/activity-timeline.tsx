"use client";

import { useState } from "react";
import { Trash2, Plus, CalendarClock } from "lucide-react";
import { Button, Select, Skeleton, EmptyState } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import {
  useLeadActivities,
  useCreateActivity,
  useToggleActivity,
  useDeleteActivity,
} from "../hooks/use-activities";
import { ACTIVITY_TYPE_META } from "../config";
import type { Activity, ActivityType } from "../types";

const TYPES = Object.keys(ACTIVITY_TYPE_META) as ActivityType[];

export function ActivityTimeline({ leadId }: { leadId: string }) {
  const { data: activities = [], isLoading } = useLeadActivities(leadId);
  const createActivity = useCreateActivity();

  const [title, setTitle] = useState("");
  const [type, setType] = useState<ActivityType>("CALL");
  const [dueAt, setDueAt] = useState("");

  function handleAdd() {
    if (!title.trim()) return;
    createActivity.mutate(
      { leadId, type, title: title.trim(), dueAt: dueAt || undefined },
      { onSuccess: () => { setTitle(""); setDueAt(""); } },
    );
  }

  return (
    <div className="space-y-4">
      {/* Criação rápida (sem <form> — este componente vive dentro do form do modal) */}
      <div className="space-y-2 rounded-xl bg-slate-50 p-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Nova atividade (ex.: Ligar para o cliente)"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
        <div className="flex gap-2">
          <Select
            size="sm"
            value={type}
            onChange={(v) => setType(v as ActivityType)}
            options={TYPES.map((t) => ({ value: t, label: ACTIVITY_TYPE_META[t].label }))}
            className="w-36"
          />
          <input
            type="datetime-local"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          />
          <Button type="button" size="sm" onClick={handleAdd} loading={createActivity.isPending}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Lista */}
      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      ) : activities.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="Nenhuma atividade ainda"
          description="Crie uma tarefa ou agende um follow-up acima."
        />
      ) : (
        <ul className="space-y-2">
          {activities.map((a) => (
            <ActivityItem key={a.id} activity={a} />
          ))}
        </ul>
      )}
    </div>
  );
}

function ActivityItem({ activity }: { activity: Activity }) {
  const toggle = useToggleActivity();
  const remove = useDeleteActivity();
  const meta = ACTIVITY_TYPE_META[activity.type];
  const Icon = meta.icon;

  const due = activity.dueAt ? new Date(activity.dueAt) : null;
  const overdue = activity.overdue ?? false;

  return (
    <li
      className={cn(
        "flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3",
        activity.done && "opacity-60",
      )}
    >
      <input
        type="checkbox"
        checked={activity.done}
        onChange={() => toggle.mutate(activity.id)}
        className="mt-1 h-4 w-4 cursor-pointer accent-brand-600"
      />
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm font-medium text-slate-800", activity.done && "line-through")}>
          {activity.title}
        </p>
        <div className="mt-0.5 flex items-center gap-2 text-xs">
          <span className="text-slate-400">{meta.label}</span>
          {due && (
            <span className={cn("flex items-center gap-1", overdue ? "font-medium text-red-600" : "text-slate-400")}>
              <CalendarClock className="h-3 w-3" />
              {due.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
              {overdue && " · atrasada"}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={() => remove.mutate(activity.id)}
        className="rounded-md p-1.5 text-slate-300 transition hover:bg-red-50 hover:text-red-500"
        aria-label="Excluir atividade"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}
