export type Role = "ADMIN" | "AGENT";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface CreateMemberInput {
  name: string;
  email: string;
  password: string;
  role?: Role;
}
