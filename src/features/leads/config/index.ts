import type { LeadSource, Priority } from "../types";

// Rótulos e metadados estáticos de UI para a feature de leads.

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
