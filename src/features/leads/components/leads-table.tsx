"use client";

import { useMemo, useState } from "react";
import { ChevronUp, ChevronDown, Inbox } from "lucide-react";
import { Avatar, Badge, EmptyState } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import { SOURCE_LABEL, PRIORITY_META } from "../config";
import type { Lead } from "../types";

type SortKey = "name" | "company" | "stage" | "budget" | "priority" | "date";
const PRIORITY_ORDER = { HIGH: 3, MEDIUM: 2, LOW: 1 } as const;

export function LeadsTable({
  leads,
  onRowClick,
}: {
  leads: Lead[];
  onRowClick: (lead: Lead) => void;
}) {
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({
    key: "stage",
    dir: 1,
  });

  const sorted = useMemo(() => {
    const val = (l: Lead): string | number => {
      switch (sort.key) {
        case "name": return l.name.toLowerCase();
        case "company": return (l.company ?? "").toLowerCase();
        case "stage": return l.stage?.position ?? 0;
        case "budget": return Number(l.budget ?? 0);
        case "priority": return PRIORITY_ORDER[l.priority];
        case "date": return l.expectedCloseDate ?? "";
      }
    };
    return [...leads].sort((a, b) => {
      const va = val(a), vb = val(b);
      return va < vb ? -sort.dir : va > vb ? sort.dir : 0;
    });
  }, [leads, sort]);

  function toggle(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: 1 }));
  }

  if (leads.length === 0) {
    return <EmptyState icon={Inbox} title="Nenhum lead ainda" description="Crie um novo negócio para começar." />;
  }

  const headers: { key: SortKey; label: string; className?: string }[] = [
    { key: "name", label: "Nome" },
    { key: "company", label: "Empresa" },
    { key: "stage", label: "Etapa" },
    { key: "priority", label: "Prioridade" },
    { key: "budget", label: "Valor", className: "text-right" },
    { key: "date", label: "Previsão" },
  ];

  return (
    <div className="mx-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:mx-6">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            {headers.map((h) => (
              <th key={h.key} className={cn("px-4 py-3 font-medium", h.className)}>
                <button
                  onClick={() => toggle(h.key)}
                  className={cn("inline-flex items-center gap-1 hover:text-slate-700", h.className === "text-right" && "flex-row-reverse")}
                >
                  {h.label}
                  {sort.key === h.key &&
                    (sort.dir === 1 ? (
                      <ChevronUp className="h-3 w-3" />
                    ) : (
                      <ChevronDown className="h-3 w-3" />
                    ))}
                </button>
              </th>
            ))}
            <th className="px-4 py-3 font-medium">Origem</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((lead) => {
            const prio = PRIORITY_META[lead.priority];
            return (
              <tr
                key={lead.id}
                onClick={() => onRowClick(lead)}
                className="cursor-pointer border-b border-slate-100 transition hover:bg-slate-50 last:border-0"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={lead.name} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">{lead.name}</p>
                      {lead.email && (
                        <p className="truncate text-xs text-slate-400">{lead.email}</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600">{lead.company ?? "—"}</td>
                <td className="px-4 py-3">
                  {lead.stage && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: lead.stage.color }} />
                      <span className="text-slate-700">{lead.stage.name}</span>
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={prio.tone}>{prio.label}</Badge>
                </td>
                <td className="px-4 py-3 text-right font-medium text-slate-800">
                  {formatBRL(lead.budget)}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {lead.expectedCloseDate
                    ? new Date(lead.expectedCloseDate).toLocaleDateString("pt-BR")
                    : "—"}
                </td>
                <td className="px-4 py-3">
                  <Badge tone="slate">{SOURCE_LABEL[lead.source]}</Badge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
