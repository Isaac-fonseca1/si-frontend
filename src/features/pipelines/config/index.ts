import type { StageCategory } from "../types";

// Rótulos e paleta estáticos da feature de pipelines.

export const CATEGORY_LABEL: Record<StageCategory, string> = {
  OPEN: "Em andamento",
  WON: "Ganho",
  LOST: "Perdido",
};

// Paleta sugerida para o seletor de cores das etapas.
export const STAGE_COLORS = [
  "#64748b",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#14b8a6",
  "#ef4444",
];
