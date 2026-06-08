import type { Property } from "@/features/properties/types";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "NEGOTIATION"
  | "WON"
  | "LOST";

export type LeadSource =
  | "WEBSITE"
  | "WHATSAPP"
  | "REFERRAL"
  | "SOCIAL"
  | "PORTAL"
  | "OTHER";

export interface Lead {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  status: LeadStatus;
  source: LeadSource;
  budget?: number | null;
  notes?: string | null;
  position: number;
  propertyId?: string | null;
  property?: Property | null;
  createdAt: string;
  updatedAt: string;
}

export interface BoardColumn {
  status: LeadStatus;
  leads: Lead[];
}

export interface Board {
  columns: BoardColumn[];
}

export interface StatusStat {
  status: LeadStatus;
  count: number;
  totalBudget: number;
}

export interface Stats {
  total: number;
  won: number;
  conversionRate: number;
  byStatus: StatusStat[];
}

export interface LeadInput {
  name: string;
  email?: string;
  phone?: string;
  status?: LeadStatus;
  source?: LeadSource;
  budget?: number;
  notes?: string;
  propertyId?: string;
}

// ── Metadados de UI por estágio ──────────────────────────────────
type Tone = "slate" | "blue" | "violet" | "amber" | "emerald" | "red";

export const STATUS_ORDER: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "NEGOTIATION",
  "WON",
  "LOST",
];

export const STATUS_META: Record<
  LeadStatus,
  { label: string; tone: Tone; accent: string }
> = {
  NEW: { label: "Novo", tone: "slate", accent: "#64748b" },
  CONTACTED: { label: "Em contato", tone: "blue", accent: "#3b82f6" },
  QUALIFIED: { label: "Qualificado", tone: "violet", accent: "#8b5cf6" },
  NEGOTIATION: { label: "Negociação", tone: "amber", accent: "#f59e0b" },
  WON: { label: "Ganho", tone: "emerald", accent: "#10b981" },
  LOST: { label: "Perdido", tone: "red", accent: "#ef4444" },
};

export const SOURCE_LABEL: Record<LeadSource, string> = {
  WEBSITE: "Site",
  WHATSAPP: "WhatsApp",
  REFERRAL: "Indicação",
  SOCIAL: "Redes sociais",
  PORTAL: "Portal",
  OTHER: "Outro",
};
