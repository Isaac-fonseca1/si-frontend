/** Chaves centralizadas de cache do TanStack Query. */
export const queryKeys = {
  me: ["auth", "me"] as const,
  pipelines: ["pipelines"] as const,
  board: (pipelineId?: string) => ["leads", "board", pipelineId ?? null] as const,
  stats: (pipelineId?: string) => ["leads", "stats", pipelineId ?? null] as const,
  properties: (filters?: unknown) => ["properties", filters ?? {}] as const,
  activitiesByLead: (leadId: string) => ["activities", "lead", leadId] as const,
  activitiesByScope: (scope: string) => ["activities", "scope", scope] as const,
  analytics: ["analytics"] as const,
  leadEvents: (id: string) => ["leads", "events", id] as const,
  recommendations: (id: string) => ["leads", "recommendations", id] as const,
  users: ["users"] as const,
  notifications: ["notifications"] as const,
  notificationsUnread: ["notifications", "unread"] as const,
  automations: ["automations"] as const,
};
