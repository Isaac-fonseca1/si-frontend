"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { chatApi } from "../api/chat.api";
import type { ChatMessage } from "../types";

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Olá! Sou o assistente da SI. Posso te ajudar com seus leads e imóveis. Como posso ajudar?",
};

/** Gerencia o histórico do chat e o envio via mutation TanStack. */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);

  const mutation = useMutation({
    mutationFn: (text: string) =>
      chatApi.ask(text, messages.slice(1)), // remove a saudação do histórico
    onSuccess: (res) =>
      setMessages((m) => [...m, { role: "assistant", content: res.reply }]),
    onError: () =>
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Desculpe, o assistente está indisponível agora.",
        },
      ]),
  });

  const send = (text: string) => {
    const content = text.trim();
    if (!content || mutation.isPending) return;
    setMessages((m) => [...m, { role: "user", content }]);
    mutation.mutate(content);
  };

  return {
    messages,
    send,
    isTyping: mutation.isPending,
    isFresh: messages.length <= 1,
  };
}
