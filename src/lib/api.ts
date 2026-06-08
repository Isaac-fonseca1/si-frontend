// Cliente HTTP fino sobre fetch, com injeção do token JWT.
import type {
  AuthUser,
  Board,
  Lead,
  LeadStatus,
  Property,
  Stats,
} from "./types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

const TOKEN_KEY = "si_token";

export const tokenStore = {
  get: () =>
    typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = tokenStore.get();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (!res.ok) {
    let message = `Erro ${res.status}`;
    try {
      const body = await res.json();
      message = Array.isArray(body.message)
        ? body.message.join(", ")
        : (body.message ?? message);
    } catch {
      /* corpo não-JSON */
    }
    throw new ApiError(res.status, message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// ── Auth ─────────────────────────────────────────────────────────
interface AuthResponse {
  access_token: string;
  user: AuthUser;
}

export const api = {
  // Auth
  register: (data: { name: string; email: string; password: string }) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  login: (data: { email: string; password: string }) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  me: () => request<AuthUser>("/auth/me"),

  // Leads
  board: () => request<Board>("/leads/board"),
  stats: () => request<Stats>("/leads/stats"),
  createLead: (data: Partial<Lead>) =>
    request<Lead>("/leads", { method: "POST", body: JSON.stringify(data) }),
  updateLead: (id: string, data: Partial<Lead>) =>
    request<Lead>(`/leads/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  moveLead: (id: string, status: LeadStatus, position: number) =>
    request<Lead>(`/leads/${id}/move`, {
      method: "PATCH",
      body: JSON.stringify({ status, position }),
    }),
  deleteLead: (id: string) =>
    request<{ deleted: boolean }>(`/leads/${id}`, { method: "DELETE" }),

  // Properties
  properties: (params?: Record<string, string | number | undefined>) => {
    const qs = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([, v]) => v !== undefined && v !== "")
            .map(([k, v]) => [k, String(v)]),
        ).toString()
      : "";
    return request<Property[]>(`/properties${qs}`);
  },
  createProperty: (data: Partial<Property>) =>
    request<Property>("/properties", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Chat
  chat: (message: string, history: { role: string; content: string }[]) =>
    request<{ reply: string; model: string }>("/chat", {
      method: "POST",
      body: JSON.stringify({ message, history }),
    }),
};
