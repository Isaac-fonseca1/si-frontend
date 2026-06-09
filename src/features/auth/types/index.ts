export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role?: "ADMIN" | "AGENT";
}

export interface AuthResponse {
  access_token: string;
  user: AuthUser;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}
