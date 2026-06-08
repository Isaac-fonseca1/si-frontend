export type StageCategory = "OPEN" | "WON" | "LOST";

export interface Stage {
  id: string;
  name: string;
  color: string;
  position: number;
  category: StageCategory;
  pipelineId?: string;
}

export interface Pipeline {
  id: string;
  name: string;
  isDefault: boolean;
  stages: Stage[];
}

export interface CreateStageInput {
  name: string;
  color?: string;
  category?: StageCategory;
}

export interface UpdateStageInput {
  name?: string;
  color?: string;
  category?: StageCategory;
}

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
