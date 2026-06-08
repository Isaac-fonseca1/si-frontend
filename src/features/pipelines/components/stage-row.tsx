"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2, Check, Percent, Clock } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import {
  CATEGORY_LABEL,
  STAGE_COLORS,
} from "../config";
import type { Stage, StageCategory, UpdateStageInput } from "../types";

const CATEGORIES = Object.keys(CATEGORY_LABEL) as StageCategory[];

export function StageRow({
  stage,
  onUpdate,
  onRemove,
}: {
  stage: Stage;
  onUpdate: (data: UpdateStageInput) => void;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: stage.id });
  const [name, setName] = useState(stage.name);
  const [prob, setProb] = useState(String(stage.probability));
  const [rotting, setRotting] = useState(
    stage.rottingDays != null ? String(stage.rottingDays) : "",
  );
  const [colorOpen, setColorOpen] = useState(false);

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm",
        isDragging && "opacity-50",
      )}
    >
      {/* Linha 1: handle, cor, nome, excluir */}
      <div className="flex items-center gap-2">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-slate-300 hover:text-slate-500 active:cursor-grabbing"
          aria-label="Reordenar"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="relative">
          <button
            onClick={() => setColorOpen((o) => !o)}
            className="h-6 w-6 rounded-md ring-2 ring-white ring-offset-1 ring-offset-slate-200"
            style={{ background: stage.color }}
            aria-label="Escolher cor"
          />
          {colorOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setColorOpen(false)} />
              <div className="absolute left-0 top-8 z-20 grid grid-cols-4 gap-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {STAGE_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      onUpdate({ color: c });
                      setColorOpen(false);
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-md"
                    style={{ background: c }}
                  >
                    {c === stage.color && <Check className="h-3.5 w-3.5 text-white" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => name.trim() && name !== stage.name && onUpdate({ name: name.trim() })}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className="min-w-0 flex-1 rounded-md border border-transparent px-2 py-1 text-sm font-medium text-slate-800 outline-none hover:border-slate-200 focus:border-brand-400 focus:bg-white"
        />

        <button
          onClick={onRemove}
          className="rounded-md p-1.5 text-slate-300 transition hover:bg-red-50 hover:text-red-500"
          aria-label="Excluir etapa"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Linha 2: categoria, probabilidade, rotting */}
      <div className="mt-2 flex flex-wrap items-center gap-2 pl-6 text-xs">
        <select
          value={stage.category}
          onChange={(e) => onUpdate({ category: e.target.value as StageCategory })}
          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-slate-600 outline-none focus:border-brand-400"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABEL[c]}
            </option>
          ))}
        </select>

        <label className="flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-slate-500">
          <Percent className="h-3.5 w-3.5" />
          <input
            type="number"
            min={0}
            max={100}
            value={prob}
            onChange={(e) => setProb(e.target.value)}
            onBlur={() => {
              const v = Math.max(0, Math.min(100, Number(prob) || 0));
              setProb(String(v));
              if (v !== stage.probability) onUpdate({ probability: v });
            }}
            className="w-12 bg-transparent text-right outline-none"
            title="Probabilidade de ganho"
          />
        </label>

        <label className="flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          <input
            type="number"
            min={0}
            value={rotting}
            placeholder="—"
            onChange={(e) => setRotting(e.target.value)}
            onBlur={() => {
              const v = rotting === "" ? null : Math.max(0, Number(rotting) || 0);
              if (v !== (stage.rottingDays ?? null)) onUpdate({ rottingDays: v });
            }}
            className="w-10 bg-transparent text-right outline-none"
            title="Dias até esfriar"
          />
          <span className="text-slate-400">d</span>
        </label>
      </div>
    </div>
  );
}
