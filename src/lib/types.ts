// Tipos compartilhados com a API do backend.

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

export type PropertyType = "APARTMENT" | "HOUSE" | "LAND" | "COMMERCIAL";
export type PropertyPurpose = "SALE" | "RENT";

export interface Property {
  id: string;
  title: string;
  description?: string | null;
  type: PropertyType;
  purpose: PropertyPurpose;
  price: number;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area?: number | null;
  city: string;
  neighborhood?: string | null;
  active: boolean;
}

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

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

// ── Rótulos e cores para a UI ────────────────────────────────────
export const STATUS_ORDER: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "NEGOTIATION",
  "WON",
  "LOST",
];

export const STATUS_LABEL: Record<LeadStatus, string> = {
  NEW: "Novo",
  CONTACTED: "Em contato",
  QUALIFIED: "Qualificado",
  NEGOTIATION: "Negociação",
  WON: "Ganho",
  LOST: "Perdido",
};

export const STATUS_ACCENT: Record<LeadStatus, string> = {
  NEW: "#64748b", // slate
  CONTACTED: "#3b82f6", // blue
  QUALIFIED: "#8b5cf6", // violet
  NEGOTIATION: "#f59e0b", // amber
  WON: "#10b981", // emerald
  LOST: "#ef4444", // red
};

export const SOURCE_LABEL: Record<LeadSource, string> = {
  WEBSITE: "Site",
  WHATSAPP: "WhatsApp",
  REFERRAL: "Indicação",
  SOCIAL: "Redes sociais",
  PORTAL: "Portal",
  OTHER: "Outro",
};

export const PROPERTY_TYPE_LABEL: Record<PropertyType, string> = {
  APARTMENT: "Apartamento",
  HOUSE: "Casa",
  LAND: "Terreno",
  COMMERCIAL: "Comercial",
};

export const PROPERTY_PURPOSE_LABEL: Record<PropertyPurpose, string> = {
  SALE: "Venda",
  RENT: "Aluguel",
};

export function formatBRL(value?: number | null): string {
  if (value == null) return "—";
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}
