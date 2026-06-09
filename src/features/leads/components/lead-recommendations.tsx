"use client";

import { Sparkles, Check } from "lucide-react";
import { Skeleton } from "@/shared/ui";
import { formatBRL } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import { PROPERTY_TYPE_LABEL } from "@/features/properties/config";
import { useRecommendations } from "../hooks/use-lead-detail";

export function LeadRecommendations({
  leadId,
  selectedId,
  onSelect,
}: {
  leadId: string;
  selectedId?: string;
  onSelect: (propertyId: string) => void;
}) {
  const { data: items = [], isLoading } = useRecommendations(leadId);

  if (isLoading) return <Skeleton className="h-20 w-full rounded-xl" />;
  if (items.length === 0) return null;

  return (
    <div>
      <p className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
        <Sparkles className="h-4 w-4 text-brand-500" />
        Imóveis recomendados
        <span className="text-xs font-normal text-slate-400">
          (pelo orçamento)
        </span>
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {items.slice(0, 4).map((p) => {
          const selected = p.id === selectedId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg border p-2.5 text-left transition",
                selected
                  ? "border-brand-400 bg-brand-50"
                  : "border-slate-200 hover:border-brand-300 hover:bg-slate-50",
              )}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-800">
                  {p.title}
                </p>
                <p className="text-xs text-slate-400">
                  {PROPERTY_TYPE_LABEL[p.type]} · {formatBRL(p.price)}
                </p>
              </div>
              {selected && <Check className="h-4 w-4 shrink-0 text-brand-600" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
