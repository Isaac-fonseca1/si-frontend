export type ActivityType = "CALL" | "EMAIL" | "MEETING" | "VISIT" | "TASK";

export type ActivityScope =
  | "today"
  | "overdue"
  | "upcoming"
  | "open"
  | "done";

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  notes?: string | null;
  dueAt?: string | null;
  done: boolean;
  doneAt?: string | null;
  overdue?: boolean;
  leadId: string;
  lead?: { id: string; name: string };
  createdAt: string;
  updatedAt: string;
}

export interface ActivityInput {
  leadId: string;
  type?: ActivityType;
  title: string;
  notes?: string;
  dueAt?: string;
}
