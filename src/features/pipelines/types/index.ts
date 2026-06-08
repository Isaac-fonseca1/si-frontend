export type StageCategory = "OPEN" | "WON" | "LOST";

export interface Stage {
  id: string;
  name: string;
  color: string;
  position: number;
  category: StageCategory;
  probability: number;
  rottingDays?: number | null;
  pipelineId?: string;
}

export interface Pipeline {
  id: string;
  name: string;
  description?: string | null;
  isDefault: boolean;
  stages: Stage[];
}

export interface CreateStageInput {
  name: string;
  color?: string;
  category?: StageCategory;
  probability?: number;
  rottingDays?: number | null;
}

export interface UpdateStageInput {
  name?: string;
  color?: string;
  category?: StageCategory;
  probability?: number;
  rottingDays?: number | null;
}
