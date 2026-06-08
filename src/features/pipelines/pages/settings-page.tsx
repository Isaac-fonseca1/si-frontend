"use client";

import { useEffect, useState } from "react";
import { Plus, Star, Trash2, GitBranch } from "lucide-react";
import { Button, Card, Skeleton, useConfirm } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";
import { usePipelines, usePipelineMutations } from "../hooks/use-pipelines";
import { StageManager } from "../components/stage-manager";

export function SettingsPage() {
  const confirm = useConfirm();
  const { data: pipelines = [], isLoading } = usePipelines();
  const { createPipeline, updatePipeline, removePipeline } = usePipelineMutations();
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [newPipeline, setNewPipeline] = useState("");

  useEffect(() => {
    if (!selectedId && pipelines.length) {
      setSelectedId((pipelines.find((p) => p.isDefault) ?? pipelines[0]).id);
    }
  }, [pipelines, selectedId]);

  const selected = pipelines.find((p) => p.id === selectedId);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newPipeline.trim()) return;
    createPipeline.mutate(newPipeline.trim(), {
      onSuccess: (p) => {
        setSelectedId(p.id);
        setNewPipeline("");
      },
    });
  }

  async function handleDelete(id: string) {
    const pipeline = pipelines.find((p) => p.id === id);
    const ok = await confirm({
      title: "Excluir pipeline",
      description: `O pipeline "${pipeline?.name}" e todas as suas etapas serão removidos.`,
      confirmText: "Excluir",
      danger: true,
    });
    if (ok) removePipeline.mutate(id, { onSuccess: () => setSelectedId(undefined) });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Configurações</h1>
        <p className="text-sm text-slate-500">
          Gerencie seus pipelines e as etapas de cada funil.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-[18rem_1fr]">
        {/* Pipelines */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-700">Pipelines</h2>
          {isLoading ? (
            <Skeleton className="h-24 w-full rounded-xl" />
          ) : (
            <div className="space-y-2">
              {pipelines.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-xl border p-3 text-left transition",
                    p.id === selectedId
                      ? "border-brand-300 bg-brand-50"
                      : "border-slate-200 bg-white hover:bg-slate-50",
                  )}
                >
                  <GitBranch className="h-4 w-4 text-slate-400" />
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800">
                    {p.name}
                  </span>
                  {p.isDefault && (
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  )}
                  <span className="text-xs text-slate-400">{p.stages.length}</span>
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleCreate} className="flex gap-2 pt-1">
            <input
              value={newPipeline}
              onChange={(e) => setNewPipeline(e.target.value)}
              placeholder="Novo pipeline…"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            />
            <Button type="submit" variant="secondary" loading={createPipeline.isPending}>
              <Plus className="h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Etapas do pipeline selecionado */}
        {isLoading ? (
          <Card className="space-y-3 p-5">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-64" />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </Card>
        ) : selected ? (
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <input
                key={selected.id}
                defaultValue={selected.name}
                onBlur={(e) => {
                  const v = e.target.value.trim();
                  if (v && v !== selected.name)
                    updatePipeline.mutate({ id: selected.id, data: { name: v } });
                }}
                className="min-w-0 flex-1 rounded-lg border border-transparent px-2 py-1 text-lg font-semibold text-slate-900 outline-none hover:border-slate-200 focus:border-brand-400"
              />
              <div className="flex items-center gap-1">
                {!selected.isDefault && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      updatePipeline.mutate({
                        id: selected.id,
                        data: { isDefault: true },
                      })
                    }
                  >
                    <Star className="h-4 w-4" /> Tornar padrão
                  </Button>
                )}
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                  aria-label="Excluir pipeline"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <input
              key={`desc-${selected.id}`}
              defaultValue={selected.description ?? ""}
              placeholder="Descrição do pipeline (opcional)…"
              onBlur={(e) => {
                const v = e.target.value.trim();
                if (v !== (selected.description ?? ""))
                  updatePipeline.mutate({ id: selected.id, data: { description: v } });
              }}
              className="mb-4 w-full rounded-lg border border-transparent px-2 py-1 text-sm text-slate-500 outline-none hover:border-slate-200 focus:border-brand-400"
            />

            <StageManager pipeline={selected} />
          </Card>
        ) : (
          <Card className="flex items-center justify-center p-10 text-sm text-slate-400">
            Selecione um pipeline.
          </Card>
        )}
      </div>
    </div>
  );
}
