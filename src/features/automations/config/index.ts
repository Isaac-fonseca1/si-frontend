import type { AutomationTrigger, AutomationAction } from "../types";

export const TRIGGER_LABEL: Record<AutomationTrigger, string> = {
  LEAD_CREATED: "Quando um negócio é criado",
  STAGE_ENTERED: "Quando entra numa etapa",
};

export const ACTION_LABEL: Record<AutomationAction, string> = {
  CREATE_TASK: "Criar uma tarefa",
  NOTIFY: "Enviar notificação",
};
