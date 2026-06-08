"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { KanbanBoard } from "@/components/KanbanBoard";
import { formatBRL, type Stats } from "@/lib/types";

export default function BoardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.stats().then(setStats).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-[100rem]">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 pt-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Funil de Leads</h1>
          <p className="text-sm text-slate-500">
            Arraste os cards entre as colunas para mudar o estágio.
          </p>
        </div>
        {stats && (
          <div className="flex gap-3">
            <Metric label="Leads" value={String(stats.total)} />
            <Metric label="Ganhos" value={String(stats.won)} />
            <Metric
              label="Conversão"
              value={`${stats.conversionRate}%`}
              highlight
            />
            <Metric
              label="Pipeline"
              value={formatBRL(
                stats.byStatus
                  .filter((s) => !["WON", "LOST"].includes(s.status))
                  .reduce((sum, s) => sum + s.totalBudget, 0),
              )}
            />
          </div>
        )}
      </div>

      <KanbanBoard />
    </div>
  );
}

function Metric({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-4 py-2 ${
        highlight
          ? "border-brand-200 bg-brand-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <p className="text-xs text-slate-500">{label}</p>
      <p
        className={`text-lg font-bold ${
          highlight ? "text-brand-700" : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
