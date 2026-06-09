import type { Property } from "@/features/properties/types";
import type { Stage, StageCategory } from "@/features/pipelines/types";

export type LeadSource =
  | "WEBSITE"
  | "WHATSAPP"
  | "REFERRAL"
  | "SOCIAL"
  | "PORTAL"
  | "OTHER";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface Lead {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  source: LeadSource;
  priority: Priority;
  budget?: number | null;
  notes?: string | null;
  tags: string[];
  expectedCloseDate?: string | null;
  position: number;
  stageChangedAt: string;
  // derivados do backend (rotting + tarefas)
  daysInStage?: number;
  isRotting?: boolean;
  openTasks?: number;
  overdueTasks?: number;
  stageId: string;
  stage?: Stage;
  propertyId?: string | null;
  property?: Property | null;
  createdAt: string;
  updatedAt: string;
}

export interface BoardColumn {
  stage: Stage;
  leads: Lead[];
}

export interface Board {
  pipeline: { id: string; name: string };
  columns: BoardColumn[];
}

export interface StageStat {
  stageId: string;
  name: string;
  color: string;
  category: StageCategory;
  probability: number;
  count: number;
  totalBudget: number;
}

export interface Stats {
  pipeline: { id: string; name: string };
  total: number;
  won: number;
  conversionRate: number;
  weightedValue: number;
  byStage: StageStat[];
}

export type LeadEventType =
  | "CREATED"
  | "STAGE_CHANGED"
  | "UPDATED"
  | "ACTIVITY_DONE";

export interface LeadEvent {
  id: string;
  type: LeadEventType;
  message: string;
  createdAt: string;
  actor?: { name: string };
}

export interface LeadInput {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  stageId?: string;
  source?: LeadSource;
  priority?: Priority;
  budget?: number;
  notes?: string;
  tags?: string[];
  expectedCloseDate?: string;
  propertyId?: string;
}
