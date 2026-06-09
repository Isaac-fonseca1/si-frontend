"use client";

import { Card, Skeleton } from "@/shared/ui";
import { useAnalytics } from "../hooks/use-analytics";
import { KpiGrid } from "../components/kpi-grid";
import { FunnelChart } from "../components/funnel-chart";
import { SourcesChart } from "../components/sources-chart";
import { TimelineChart } from "../components/timeline-chart";

export function DashboardPage() {
  const { data, isLoading } = useAnalytics();

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 md:px-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Visão geral do seu funil, origens e desempenho.
        </p>
      </header>

      {isLoading || !data ? (
        <DashboardSkeleton />
      ) : (
        <>
          <KpiGrid kpis={data.kpis} />

          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="Funil de vendas" subtitle="Leads por etapa">
              <FunnelChart data={data.funnel} />
            </ChartCard>
            <ChartCard title="Origem dos leads" subtitle="De onde eles vêm">
              <SourcesChart data={data.sources} />
            </ChartCard>
          </div>

          <ChartCard
            title="Evolução"
            subtitle="Leads criados e receita ganha (últimos 6 meses)"
          >
            <TimelineChart data={data.timeline} />
          </ChartCard>
        </>
      )}
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="mb-4">
        <h2 className="font-semibold text-slate-900">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>
      {children}
    </Card>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-72 rounded-2xl" />
        <Skeleton className="h-72 rounded-2xl" />
      </div>
      <Skeleton className="h-72 rounded-2xl" />
    </>
  );
}
