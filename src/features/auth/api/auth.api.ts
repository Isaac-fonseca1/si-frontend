import { http } from "@/shared/api/http";
import type {
  AuthResponse,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "../types";

export const authApi = {
  login: (data: LoginInput) =>
    http<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  register: (data: RegisterInput) =>
    http<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  me: () => http<AuthUser>("/auth/me"),
};
