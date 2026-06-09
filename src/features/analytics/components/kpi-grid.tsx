"use client";

import {
  Users,
  Trophy,
  TrendingUp,
  DollarSign,
  Target,
  CheckSquare,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import type { AnalyticsKpis } from "../types";

export function KpiGrid({ kpis }: { kpis: AnalyticsKpis }) {
  const items: {
    icon: LucideIcon;
    label: string;
    value: string;
    sub?: string;
    tone: string;
  }[] = [
    { icon: Users, label: "Total de leads", value: String(kpis.totalLeads), tone: "bg-slate-100 text-slate-600" },
    { icon: Trophy, label: "Negócios ganhos", value: String(kpis.won), sub: formatBRL(kpis.wonValue), tone: "bg-emerald-100 text-emerald-600" },
    { icon: TrendingUp, label: "Conversão", value: `${kpis.conversionRate}%`, tone: "bg-brand-100 text-brand-600" },
    { icon: Target, label: "Previsão ponderada", value: formatBRL(kpis.weightedValue), tone: "bg-violet-100 text-violet-600" },
    { icon: DollarSign, label: "Em aberto", value: String(kpis.open), tone: "bg-blue-100 text-blue-600" },
    {
      icon: CheckSquare,
      label: "Tarefas pendentes",
      value: String(kpis.pendingTasks),
      sub: kpis.overdueTasks > 0 ? `${kpis.overdueTasks} atrasada(s)` : undefined,
      tone: kpis.overdueTasks > 0 ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
      {items.map((it) => (
        <Card key={it.label} className="p-4">
          <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", it.tone)}>
            <it.icon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-2xl font-bold text-slate-900">{it.value}</p>
          <p className="text-xs text-slate-500">{it.label}</p>
          {it.sub && <p className="mt-0.5 text-xs font-medium text-slate-400">{it.sub}</p>}
        </Card>
      ))}
    </div>
  );
}
