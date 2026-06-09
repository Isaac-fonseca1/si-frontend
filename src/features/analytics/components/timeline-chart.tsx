"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatBRL } from "@/shared/lib/format";
import type { TimelinePoint } from "../types";

export function TimelineChart({ data }: { data: TimelinePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={data} margin={{ left: -8, right: 8, top: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: "#64748b" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          yAxisId="left"
          tick={{ fontSize: 12, fill: "#64748b" }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <YAxis yAxisId="right" orientation="right" hide />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
          formatter={(value, name) =>
            name === "Receita ganha"
              ? [formatBRL(Number(value)), name as string]
              : [`${value}`, name as string]
          }
        />
        <Bar
          yAxisId="left"
          dataKey="created"
          name="Leads criados"
          fill="#fdba74"
          radius={[6, 6, 0, 0]}
          barSize={28}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="wonValue"
          name="Receita ganha"
          stroke="#ea580c"
          strokeWidth={2.5}
          dot={{ r: 3 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
