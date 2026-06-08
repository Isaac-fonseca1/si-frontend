import { http } from "@/shared/api/http";
import type { ChatMessage, ChatResponse } from "../types";

export const chatApi = {
  ask: (message: string, history: ChatMessage[]) =>
    http<ChatResponse>("/chat", {
      method: "POST",
      body: JSON.stringify({ message, history }),
    }),
};
