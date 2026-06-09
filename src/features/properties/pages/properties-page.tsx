"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, Building2, Plus } from "lucide-react";
import { Select, Skeleton, EmptyState, Button } from "@/shared/ui";
import { useProperties } from "../hooks/use-properties";
import { PropertyCard } from "../components/property-card";
import { PropertyModal } from "../components/property-modal";
import { PROPERTY_TYPE_LABEL } from "../config";
import type { Property, PropertyFilters, PropertyType } from "../types";

type ModalState = { open: false } | { open: true; property?: Property };

const TYPE_OPTIONS = [
  { value: "", label: "Todos os tipos" },
  ...(Object.keys(PROPERTY_TYPE_LABEL) as PropertyType[]).map((t) => ({
    value: t,
    label: PROPERTY_TYPE_LABEL[t],
  })),
];

export function PropertiesPage() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [modal, setModal] = useState<ModalState>({ open: false });
  const { data: items = [], isLoading, isPlaceholderData } = useProperties(filters);

  function update(patch: Partial<PropertyFilters>) {
    setFilters((f) => ({ ...f, ...patch }));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Imóveis</h1>
          <p className="text-sm text-slate-500">
            Portfólio disponível — use os filtros para refinar a busca.
          </p>
        </div>
        <Button onClick={() => setModal({ open: true })}>
          <Plus className="h-4 w-4" /> Novo imóvel
        </Button>
      </header>

      {/* Filtros */}
      <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={filters.q ?? ""}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Buscar título ou bairro…"
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          />
        </div>
        <Select
          options={TYPE_OPTIONS}
          value={filters.type ?? ""}
          onChange={(v) => update({ type: v as PropertyType | "" })}
        />
        <Select
          options={[
            { value: "", label: "Venda e aluguel" },
            { value: "SALE", label: "Venda" },
            { value: "RENT", label: "Aluguel" },
          ]}
          value={filters.purpose ?? ""}
          onChange={(v) =>
            update({ purpose: v as PropertyFilters["purpose"] })
          }
        />
        <input
          type="number"
          value={filters.maxPrice ?? ""}
          onChange={(e) => update({ maxPrice: e.target.value })}
          placeholder="Preço máximo (R$)"
          className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
      </div>

      {/* Resultados */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Skeleton className="h-44 w-full rounded-none" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-6 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="Nenhum imóvel encontrado"
          description="Tente ajustar os filtros de busca."
        />
      ) : (
        <div
          className={`grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${
            isPlaceholderData ? "opacity-60" : ""
          }`}
        >
          {items.map((p) => (
            <PropertyCard
              key={p.id}
              property={p}
              onClick={() => setModal({ open: true, property: p })}
            />
          ))}
        </div>
      )}

      <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
        <SlidersHorizontal className="h-3.5 w-3.5" />
        {items.length} {items.length === 1 ? "imóvel" : "imóveis"}
      </p>

      <PropertyModal
        open={modal.open}
        property={modal.open ? modal.property : undefined}
        onClose={() => setModal({ open: false })}
      />
    </div>
  );
}
