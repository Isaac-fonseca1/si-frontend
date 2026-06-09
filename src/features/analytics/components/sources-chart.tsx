"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { SOURCE_LABEL } from "@/features/leads/config";
import type { LeadSource } from "@/features/leads/types";
import { SOURCE_COLORS } from "../config";
import type { SourceDatum } from "../types";

export function SourcesChart({ data }: { data: SourceDatum[] }) {
  const chartData = data.map((d) => ({
    name: SOURCE_LABEL[d.source as LeadSource] ?? d.source,
    value: d.count,
  }));

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row">
      <ResponsiveContainer width="100%" height={200} className="max-w-[220px]">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={48}
            outerRadius={80}
            paddingAngle={2}
            stroke="none"
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={SOURCE_COLORS[i % SOURCE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`${value} leads`, ""]}
            contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legenda */}
      <ul className="flex-1 space-y-1.5">
        {chartData.map((d, i) => (
          <li key={d.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: SOURCE_COLORS[i % SOURCE_COLORS.length] }}
            />
            <span className="flex-1 text-slate-600">{d.name}</span>
            <span className="font-medium text-slate-800">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
