export type AutomationTrigger = "LEAD_CREATED" | "STAGE_ENTERED";
export type AutomationAction = "CREATE_TASK" | "NOTIFY";

export interface AutomationRule {
  id: string;
  name: string;
  trigger: AutomationTrigger;
  stageId?: string | null;
  action: AutomationAction;
  taskTitle?: string | null;
  taskDueInDays?: number | null;
  notifyMessage?: string | null;
  active: boolean;
  createdAt: string;
}

export interface AutomationInput {
  name: string;
  trigger: AutomationTrigger;
  stageId?: string;
  action: AutomationAction;
  taskTitle?: string;
  taskDueInDays?: number;
  notifyMessage?: string;
  active?: boolean;
}
