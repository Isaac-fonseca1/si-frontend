"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Modal, Input, Select, Button } from "@/shared/ui";
import { useProperties } from "@/features/properties/hooks/use-properties";
import { useCreateLead, useUpdateLead, useDeleteLead } from "../hooks/use-leads";
import {
  STATUS_ORDER,
  STATUS_META,
  SOURCE_LABEL,
  type Lead,
  type LeadSource,
  type LeadStatus,
} from "../types";

const SOURCES = Object.keys(SOURCE_LABEL) as LeadSource[];

export function LeadModal({
  open,
  lead,
  defaultStatus,
  onClose,
}: {
  open: boolean;
  lead?: Lead;
  defaultStatus?: LeadStatus;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title={lead ? "Editar lead" : "Novo lead"}>
      {/* O form só monta quando o modal abre → estado sempre limpo por lead. */}
      <LeadForm lead={lead} defaultStatus={defaultStatus} onClose={onClose} />
    </Modal>
  );
}

function LeadForm({
  lead,
  defaultStatus,
  onClose,
}: {
  lead?: Lead;
  defaultStatus?: LeadStatus;
  onClose: () => void;
}) {
  const editing = !!lead;
  const { data: properties = [] } = useProperties({});
  const createLead = useCreateLead();
  const updateLead = useUpdateLead();
  const deleteLead = useDeleteLead();

  const [name, setName] = useState(lead?.name ?? "");
  const [email, setEmail] = useState(lead?.email ?? "");
  const [phone, setPhone] = useState(lead?.phone ?? "");
  const [status, setStatus] = useState<LeadStatus>(
    lead?.status ?? defaultStatus ?? "NEW",
  );
  const [source, setSource] = useState<LeadSource>(lead?.source ?? "WEBSITE");
  const [budget, setBudget] = useState(lead?.budget?.toString() ?? "");
  const [propertyId, setPropertyId] = useState(lead?.propertyId ?? "");
  const [notes, setNotes] = useState(lead?.notes ?? "");

  const saving = createLead.isPending || updateLead.isPending;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = {
      name,
      email: email || undefined,
      phone: phone || undefined,
      status,
      source,
      budget: budget ? Number(budget) : undefined,
      propertyId: propertyId || undefined,
      notes: notes || undefined,
    };
    const opts = { onSuccess: onClose };
    if (editing) updateLead.mutate({ id: lead.id, data }, opts);
    else createLead.mutate(data, opts);
  }

  function handleDelete() {
    if (lead && confirm("Excluir este lead?"))
      deleteLead.mutate(lead.id, { onSuccess: onClose });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-6">
      <Input
        label="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="E-mail"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Telefone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Estágio"
          value={status}
          onChange={(e) => setStatus(e.target.value as LeadStatus)}
          options={STATUS_ORDER.map((s) => ({
            value: s,
            label: STATUS_META[s].label,
          }))}
        />
        <Select
          label="Origem"
          value={source}
          onChange={(e) => setSource(e.target.value as LeadSource)}
          options={SOURCES.map((s) => ({ value: s, label: SOURCE_LABEL[s] }))}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Orçamento (R$)"
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
        <Select
          label="Imóvel de interesse"
          value={propertyId}
          onChange={(e) => setPropertyId(e.target.value)}
          options={[
            { value: "", label: "— nenhum —" },
            ...properties.map((p) => ({ value: p.id, label: p.title })),
          ]}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Observações
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
      </div>

      <div className="flex items-center justify-between pt-2">
        {editing ? (
          <Button
            type="button"
            variant="ghost"
            onClick={handleDelete}
            className="text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" /> Excluir
          </Button>
        ) : (
          <span />
        )}
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={saving}>
            Salvar
          </Button>
        </div>
      </div>
    </form>
  );
}
