"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  STATUS_ORDER,
  STATUS_LABEL,
  SOURCE_LABEL,
  type Lead,
  type LeadSource,
  type LeadStatus,
  type Property,
} from "@/lib/types";

const SOURCES = Object.keys(SOURCE_LABEL) as LeadSource[];

export function LeadModal({
  initial,
  defaultStatus,
  onClose,
  onSaved,
}: {
  initial?: Lead;
  defaultStatus?: LeadStatus;
  onClose: () => void;
  onSaved: () => void;
}) {
  const editing = !!initial;
  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [status, setStatus] = useState<LeadStatus>(
    initial?.status ?? defaultStatus ?? "NEW",
  );
  const [source, setSource] = useState<LeadSource>(initial?.source ?? "WEBSITE");
  const [budget, setBudget] = useState(initial?.budget?.toString() ?? "");
  const [propertyId, setPropertyId] = useState(initial?.propertyId ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [properties, setProperties] = useState<Property[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.properties().then(setProperties).catch(() => {});
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      name,
      email: email || undefined,
      phone: phone || undefined,
      status,
      source,
      budget: budget ? Number(budget) : undefined,
      propertyId: propertyId || undefined,
      notes: notes || undefined,
    };
    try {
      if (editing) await api.updateLead(initial!.id, payload);
      else await api.createLead(payload);
      onSaved();
    } catch {
      setError("Erro ao salvar o lead.");
      setSaving(false);
    }
  }

  async function remove() {
    if (!initial || !confirm("Excluir este lead?")) return;
    await api.deleteLead(initial.id);
    onSaved();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl thin-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-slate-900">
          {editing ? "Editar lead" : "Novo lead"}
        </h2>

        <form onSubmit={save} className="mt-4 space-y-3">
          <Input label="Nome *" value={name} onChange={setName} required />
          <div className="grid grid-cols-2 gap-3">
            <Input label="E-mail" value={email} onChange={setEmail} type="email" />
            <Input label="Telefone" value={phone} onChange={setPhone} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Estágio"
              value={status}
              onChange={(v) => setStatus(v as LeadStatus)}
              options={STATUS_ORDER.map((s) => ({
                value: s,
                label: STATUS_LABEL[s],
              }))}
            />
            <Select
              label="Origem"
              value={source}
              onChange={(v) => setSource(v as LeadSource)}
              options={SOURCES.map((s) => ({ value: s, label: SOURCE_LABEL[s] }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Orçamento (R$)"
              value={budget}
              onChange={setBudget}
              type="number"
            />
            <Select
              label="Imóvel de interesse"
              value={propertyId}
              onChange={setPropertyId}
              options={[
                { value: "", label: "— nenhum —" },
                ...properties.map((p) => ({ value: p.id, label: p.title })),
              ]}
            />
          </div>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">
              Observações
            </span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex items-center justify-between pt-2">
            {editing ? (
              <button
                type="button"
                onClick={remove}
                className="text-sm text-red-600 hover:underline"
              >
                Excluir
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
              >
                {saving ? "Salvando…" : "Salvar"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
      />
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
