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
