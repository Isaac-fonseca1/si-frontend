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
  count: number;
  totalBudget: number;
}

export interface Stats {
  pipeline: { id: string; name: string };
  total: number;
  won: number;
  conversionRate: number;
  byStage: StageStat[];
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

// ── Metadados de UI ──────────────────────────────────────────────
export const SOURCE_LABEL: Record<LeadSource, string> = {
  WEBSITE: "Site",
  WHATSAPP: "WhatsApp",
  REFERRAL: "Indicação",
  SOCIAL: "Redes sociais",
  PORTAL: "Portal",
  OTHER: "Outro",
};

type Tone = "slate" | "blue" | "red";

export const PRIORITY_META: Record<
  Priority,
  { label: string; tone: Tone; color: string }
> = {
  LOW: { label: "Baixa", tone: "slate", color: "#94a3b8" },
  MEDIUM: { label: "Média", tone: "blue", color: "#3b82f6" },
  HIGH: { label: "Alta", tone: "red", color: "#ef4444" },
};
