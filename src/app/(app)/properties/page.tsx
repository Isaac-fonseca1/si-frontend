"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  formatBRL,
  PROPERTY_TYPE_LABEL,
  PROPERTY_PURPOSE_LABEL,
  type Property,
  type PropertyType,
  type PropertyPurpose,
} from "@/lib/types";

const TYPES = Object.keys(PROPERTY_TYPE_LABEL) as PropertyType[];

export default function PropertiesPage() {
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [type, setType] = useState<PropertyType | "">("");
  const [purpose, setPurpose] = useState<PropertyPurpose | "">("");
  const [maxPrice, setMaxPrice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.properties({
        q: q || undefined,
        type: type || undefined,
        purpose: purpose || undefined,
        maxPrice: maxPrice || undefined,
      });
      setItems(data);
    } finally {
      setLoading(false);
    }
  }, [q, type, purpose, maxPrice]);

  useEffect(() => {
    const t = setTimeout(load, 300); // debounce
    return () => clearTimeout(t);
  }, [load]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-900">Imóveis</h1>
      <p className="text-sm text-slate-500">
        Portfólio disponível — use os filtros para refinar a busca.
      </p>

      {/* Filtros */}
      <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por título ou bairro…"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:col-span-2"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as PropertyType | "")}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-brand-500"
        >
          <option value="">Todos os tipos</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {PROPERTY_TYPE_LABEL[t]}
            </option>
          ))}
        </select>
        <select
          value={purpose}
          onChange={(e) => setPurpose(e.target.value as PropertyPurpose | "")}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-brand-500"
        >
          <option value="">Venda e aluguel</option>
          <option value="SALE">Venda</option>
          <option value="RENT">Aluguel</option>
        </select>
        <input
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          type="number"
          placeholder="Preço máximo (R$)"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:col-span-4"
        />
      </div>

      {/* Lista */}
      {loading ? (
        <p className="mt-8 text-center text-slate-400">Carregando imóveis…</p>
      ) : items.length === 0 ? (
        <p className="mt-8 text-center text-slate-400">
          Nenhum imóvel encontrado com esses filtros.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function PropertyCard({ property: p }: { property: Property }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="flex h-28 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-4xl">
        {p.type === "HOUSE"
          ? "🏡"
          : p.type === "APARTMENT"
            ? "🏢"
            : p.type === "LAND"
              ? "🌳"
              : "🏬"}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase text-slate-500">
            {PROPERTY_TYPE_LABEL[p.type]}
          </span>
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium uppercase text-brand-600">
            {PROPERTY_PURPOSE_LABEL[p.purpose]}
          </span>
        </div>
        <h3 className="mt-2 font-semibold text-slate-900">{p.title}</h3>
        <p className="text-sm text-slate-500">
          {p.neighborhood ? `${p.neighborhood}, ` : ""}
          {p.city}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-brand-600">
            {formatBRL(p.price)}
          </span>
          <span className="text-xs text-slate-400">
            {[p.bedrooms && `${p.bedrooms}q`, p.area && `${p.area}m²`]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </div>
      </div>
    </article>
  );
}
