import { http } from "@/shared/api/http";
import type { CreateMemberInput, TeamMember } from "../types";

export const teamApi = {
  list: () => http<TeamMember[]>("/users"),
  create: (data: CreateMemberInput) =>
    http<TeamMember>("/users", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
