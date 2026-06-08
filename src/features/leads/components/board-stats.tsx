"use client";

import {
  Users,
  Trophy,
  TrendingUp,
  Wallet,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Skeleton } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { useStats } from "../hooks/use-leads";

export function BoardStats({ pipelineId }: { pipelineId?: string }) {
  const { data: stats, isLoading } = useStats(pipelineId);

  if (isLoading || !stats) {
    return (
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[68px] w-40 rounded-xl" />
        ))}
      </div>
    );
  }

  // "Pipeline" = soma do orçamento das etapas em andamento.
  const pipeline = stats.byStage
    .filter((s) => s.category === "OPEN")
    .reduce((sum, s) => sum + s.totalBudget, 0);

  return (
    <div className="flex flex-wrap gap-3">
      <Metric icon={Users} label="Leads" value={String(stats.total)} tone="slate" />
      <Metric icon={Trophy} label="Ganhos" value={String(stats.won)} tone="emerald" />
      <Metric icon={TrendingUp} label="Conversão" value={`${stats.conversionRate}%`} tone="brand" />
      <Metric icon={Wallet} label="Pipeline" value={formatBRL(pipeline)} tone="slate" />
      <Metric
        icon={Target}
        label="Previsão ponderada"
        value={formatBRL(stats.weightedValue)}
        tone="emerald"
      />
    </div>
  );
}

const toneMap = {
  slate: "bg-slate-100 text-slate-600",
  emerald: "bg-emerald-100 text-emerald-600",
  brand: "bg-brand-100 text-brand-600",
} as const;

function Metric({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: keyof typeof toneMap;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneMap[tone]}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-lg font-bold leading-tight text-slate-900">{value}</p>
      </div>
    </div>
  );
}
