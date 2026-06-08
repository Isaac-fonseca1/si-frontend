/** Chaves centralizadas de cache do TanStack Query. */
export const queryKeys = {
  me: ["auth", "me"] as const,
  board: ["leads", "board"] as const,
  stats: ["leads", "stats"] as const,
  properties: (filters?: unknown) =>
    ["properties", filters ?? {}] as const,
};
