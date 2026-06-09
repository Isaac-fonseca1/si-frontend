"use client";

import { useMemo, useState } from "react";
import { Plus, Zap, Trash2, ArrowRight } from "lucide-react";
import {
  Button,
  Card,
  Input,
  Select,
  Skeleton,
  EmptyState,
  Modal,
  useConfirm,
} from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import { usePipelines } from "@/features/pipelines/hooks/use-pipelines";
import { useAutomations, useAutomationMutations } from "../hooks/use-automations";
import { TRIGGER_LABEL, ACTION_LABEL } from "../config";
import type {
  AutomationAction,
  AutomationRule,
  AutomationTrigger,
} from "../types";

export function AutomationsPage() {
  const { data: rules = [], isLoading } = useAutomations();
  const { updateAutomation, removeAutomation } = useAutomationMutations();
  const { data: pipelines = [] } = usePipelines();
  const confirm = useConfirm();
  const [open, setOpen] = useState(false);

  const stageName = useMemo(() => {
    const map = new Map<string, string>();
    pipelines.forEach((p) =>
      p.stages.forEach((s) => map.set(s.id, `${p.name} · ${s.name}`)),
    );
    return map;
  }, [pipelines]);

  function describe(r: AutomationRule) {
    const when =
      r.trigger === "STAGE_ENTERED"
        ? `Entra em "${stageName.get(r.stageId ?? "") ?? "etapa"}"`
        : "Negócio criado";
    const then =
      r.action === "CREATE_TASK"
        ? `criar tarefa "${r.taskTitle}"${r.taskDueInDays != null ? ` (em ${r.taskDueInDays}d)` : ""}`
        : `notificar`;
    return { when, then };
  }

  async function handleDelete(r: AutomationRule) {
    const ok = await confirm({
      title: "Excluir automação",
      description: `"${r.name}" será removida.`,
      confirmText: "Excluir",
      danger: true,
    });
    if (ok) removeAutomation.mutate(r.id);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-6">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Automações</h1>
          <p className="text-sm text-slate-500">
            Dispare ações automaticamente conforme os negócios avançam.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Nova automação
        </Button>
      </header>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : rules.length === 0 ? (
        <EmptyState
          icon={Zap}
          title="Nenhuma automação"
          description="Crie regras para economizar trabalho repetitivo."
        />
      ) : (
        <div className="space-y-2">
          {rules.map((r) => {
            const { when, then } = describe(r);
            return (
              <Card key={r.id} className="flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <Zap className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-800">{r.name}</p>
                  <p className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    {when} <ArrowRight className="h-3 w-3" /> {then}
                  </p>
                </div>
                <button
                  onClick={() =>
                    updateAutomation.mutate({ id: r.id, data: { active: !r.active } })
                  }
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition",
                    r.active ? "bg-brand-500" : "bg-slate-300",
                  )}
                  title={r.active ? "Ativa" : "Inativa"}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all",
                      r.active ? "left-[1.125rem]" : "left-0.5",
                    )}
                  />
                </button>
                <button
                  onClick={() => handleDelete(r)}
                  className="shrink-0 rounded-md p-1.5 text-slate-300 transition hover:bg-red-50 hover:text-red-500"
                  aria-label="Excluir"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </Card>
            );
          })}
        </div>
      )}

      <AutomationModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function AutomationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Nova automação">
      <AutomationForm onClose={onClose} />
    </Modal>
  );
}

function AutomationForm({ onClose }: { onClose: () => void }) {
  const { createAutomation } = useAutomationMutations();
  const { data: pipelines = [] } = usePipelines();

  const [name, setName] = useState("");
  const [trigger, setTrigger] = useState<AutomationTrigger>("STAGE_ENTERED");
  const [stageId, setStageId] = useState("");
  const [action, setAction] = useState<AutomationAction>("CREATE_TASK");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDueInDays, setTaskDueInDays] = useState("2");
  const [notifyMessage, setNotifyMessage] = useState("");

  const stageOptions = useMemo(() => {
    const opts: { value: string; label: string }[] = [];
    pipelines.forEach((p) =>
      p.stages.forEach((s) =>
        opts.push({ value: s.id, label: `${p.name} · ${s.name}` }),
      ),
    );
    return opts;
  }, [pipelines]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createAutomation.mutate(
      {
        name,
        trigger,
        stageId: trigger === "STAGE_ENTERED" ? stageId || stageOptions[0]?.value : undefined,
        action,
        taskTitle: action === "CREATE_TASK" ? taskTitle : undefined,
        taskDueInDays:
          action === "CREATE_TASK" && taskDueInDays
            ? Number(taskDueInDays)
            : undefined,
        notifyMessage: action === "NOTIFY" ? notifyMessage : undefined,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-6">
      <Input label="Nome da automação" value={name} onChange={(e) => setName(e.target.value)} required />

      <Select
        label="Gatilho"
        value={trigger}
        onChange={(v) => setTrigger(v as AutomationTrigger)}
        options={[
          { value: "STAGE_ENTERED", label: TRIGGER_LABEL.STAGE_ENTERED },
          { value: "LEAD_CREATED", label: TRIGGER_LABEL.LEAD_CREATED },
        ]}
      />

      {trigger === "STAGE_ENTERED" && (
        <Select
          label="Etapa"
          value={stageId || stageOptions[0]?.value || ""}
          onChange={setStageId}
          options={stageOptions}
        />
      )}

      <Select
        label="Ação"
        value={action}
        onChange={(v) => setAction(v as AutomationAction)}
        options={[
          { value: "CREATE_TASK", label: ACTION_LABEL.CREATE_TASK },
          { value: "NOTIFY", label: ACTION_LABEL.NOTIFY },
        ]}
      />

      {action === "CREATE_TASK" ? (
        <div className="grid grid-cols-[1fr_7rem] gap-3">
          <Input label="Título da tarefa" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} required />
          <Input label="Prazo (dias)" type="number" value={taskDueInDays} onChange={(e) => setTaskDueInDays(e.target.value)} />
        </div>
      ) : (
        <Input label="Mensagem da notificação" value={notifyMessage} onChange={(e) => setNotifyMessage(e.target.value)} required />
      )}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" loading={createAutomation.isPending}>
          Criar automação
        </Button>
      </div>
    </form>
  );
}
