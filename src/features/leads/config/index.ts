import {
  Sparkles,
  ArrowRightLeft,
  Pencil,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import type { LeadEventType, LeadSource, Priority } from "../types";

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

export const EVENT_META: Record<
  LeadEventType,
  { icon: LucideIcon; color: string }
> = {
  CREATED: { icon: Sparkles, color: "#10b981" },
  STAGE_CHANGED: { icon: ArrowRightLeft, color: "#3b82f6" },
  UPDATED: { icon: Pencil, color: "#64748b" },
  ACTIVITY_DONE: { icon: CheckCircle2, color: "#8b5cf6" },
};
