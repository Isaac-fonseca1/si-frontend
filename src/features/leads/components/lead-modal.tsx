"use client";

import { useState } from "react";
import {
  User,
  Briefcase,
  StickyNote,
  CalendarClock,
  History,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { Modal, Input, Select, Button, TagsInput, useConfirm } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import { ActivityTimeline } from "@/features/activities/components/activity-timeline";
import { useProperties } from "@/features/properties/hooks/use-properties";
import { LeadHistory } from "./lead-history";
import { LeadRecommendations } from "./lead-recommendations";
import type { Stage } from "@/features/pipelines/types";
import { useCreateLead, useUpdateLead, useDeleteLead } from "../hooks/use-leads";
import { SOURCE_LABEL, PRIORITY_META } from "../config";
import type { Lead, LeadSource, Priority } from "../types";

const SOURCES = Object.keys(SOURCE_LABEL) as LeadSource[];
const PRIORITIES = Object.keys(PRIORITY_META) as Priority[];

type Tab = "contact" | "deal" | "notes" | "activities" | "history";
const BASE_TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "contact", label: "Contato", icon: User },
  { id: "deal", label: "Negócio", icon: Briefcase },
  { id: "notes", label: "Notas", icon: StickyNote },
];
const EDIT_TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "activities", label: "Atividades", icon: CalendarClock },
  { id: "history", label: "Histórico", icon: History },
];

export function LeadModal({
  open,
  lead,
  defaultStageId,
  stages,
  onClose,
}: {
  open: boolean;
  lead?: Lead;
  defaultStageId?: string;
  stages: Stage[];
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title={lead ? "Editar negócio" : "Novo negócio"}>
      <LeadForm
        lead={lead}
        defaultStageId={defaultStageId}
        stages={stages}
        onClose={onClose}
      />
    </Modal>
  );
}

function LeadForm({
  lead,
  defaultStageId,
  stages,
  onClose,
}: {
  lead?: Lead;
  defaultStageId?: string;
  stages: Stage[];
  onClose: () => void;
}) {
  const editing = !!lead;
  const confirm = useConfirm();
  const { data: properties = [] } = useProperties({});
  const createLead = useCreateLead();
  const updateLead = useUpdateLead();
  const deleteLead = useDeleteLead();

  const [tab, setTab] = useState<Tab>("contact");
  const [name, setName] = useState(lead?.name ?? "");
  const [email, setEmail] = useState(lead?.email ?? "");
  const [phone, setPhone] = useState(lead?.phone ?? "");
  const [company, setCompany] = useState(lead?.company ?? "");
  const [stageId, setStageId] = useState(
    lead?.stageId ?? defaultStageId ?? stages[0]?.id ?? "",
  );
  const [source, setSource] = useState<LeadSource>(lead?.source ?? "WEBSITE");
  const [priority, setPriority] = useState<Priority>(lead?.priority ?? "MEDIUM");
  const [budget, setBudget] = useState(lead?.budget?.toString() ?? "");
  const [expectedCloseDate, setExpectedCloseDate] = useState(
    lead?.expectedCloseDate ? lead.expectedCloseDate.slice(0, 10) : "",
  );
  const [propertyId, setPropertyId] = useState(lead?.propertyId ?? "");
  const [tags, setTags] = useState<string[]>(lead?.tags ?? []);
  const [notes, setNotes] = useState(lead?.notes ?? "");

  const saving = createLead.isPending || updateLead.isPending;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = {
      name,
      email: email || undefined,
      phone: phone || undefined,
      company: company || undefined,
      stageId,
      source,
      priority,
      budget: budget ? Number(budget) : undefined,
      expectedCloseDate: expectedCloseDate || undefined,
      propertyId: propertyId || undefined,
      tags,
      notes: notes || undefined,
    };
    const opts = { onSuccess: onClose };
    if (editing) updateLead.mutate({ id: lead.id, data }, opts);
    else createLead.mutate(data, opts);
  }

  async function handleDelete() {
    if (!lead) return;
    const ok = await confirm({
      title: "Excluir negócio",
      description: `O negócio "${lead.name}" será removido permanentemente.`,
      confirmText: "Excluir",
      danger: true,
    });
    if (ok) deleteLead.mutate(lead.id, { onSuccess: onClose });
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Abas */}
      <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-6 pt-2 thin-scroll">
        {(editing ? [...BASE_TABS, ...EDIT_TABS] : BASE_TABS).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition",
              tab === id
                ? "border-brand-600 text-brand-700"
                : "border-transparent text-slate-500 hover:text-slate-700",
            )}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-6">
        {tab === "contact" && (
          <>
            <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} required />
            <div className="grid grid-cols-2 gap-3">
              <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Telefone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <Input label="Empresa" value={company} onChange={(e) => setCompany(e.target.value)} />
          </>
        )}

        {tab === "deal" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Etapa"
                value={stageId}
                onChange={(v) => setStageId(v)}
                options={stages.map((s) => ({ value: s.id, label: s.name }))}
              />
              <Select
                label="Prioridade"
                value={priority}
                onChange={(v) => setPriority(v as Priority)}
                options={PRIORITIES.map((p) => ({ value: p, label: PRIORITY_META[p].label }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Orçamento (R$)" type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
              <Input
                label="Previsão de fechamento"
                type="date"
                value={expectedCloseDate}
                onChange={(e) => setExpectedCloseDate(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Origem"
                value={source}
                onChange={(v) => setSource(v as LeadSource)}
                options={SOURCES.map((s) => ({ value: s, label: SOURCE_LABEL[s] }))}
              />
              <Select
                label="Imóvel de interesse"
                value={propertyId}
                onChange={(v) => setPropertyId(v)}
                options={[
                  { value: "", label: "— nenhum —" },
                  ...properties.map((p) => ({ value: p.id, label: p.title })),
                ]}
              />
            </div>

            {editing && (
              <LeadRecommendations
                leadId={lead.id}
                selectedId={propertyId}
                onSelect={setPropertyId}
              />
            )}
          </>
        )}

        {tab === "notes" && (
          <>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Etiquetas</label>
              <TagsInput value={tags} onChange={setTags} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Observações</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              />
            </div>
          </>
        )}

        {tab === "activities" && lead && <ActivityTimeline leadId={lead.id} />}
        {tab === "history" && lead && <LeadHistory leadId={lead.id} />}
      </div>

      {/* Rodapé */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
        {editing ? (
          <Button type="button" variant="ghost" onClick={handleDelete} className="text-red-600 hover:bg-red-50">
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
