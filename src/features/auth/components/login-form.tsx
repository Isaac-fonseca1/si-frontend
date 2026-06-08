"use client";

import { useState } from "react";
import { Input, Button } from "@/shared/ui";
import { ApiError } from "@/shared/api/http";
import { useLogin } from "../hooks/use-auth-mutations";

export function LoginForm() {
  const login = useLogin();
  const [email, setEmail] = useState("demo@si.com");
  const [password, setPassword] = useState("123456");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login.mutate({ email, password });
  }

  const error =
    login.error instanceof ApiError
      ? login.error.message
      : login.error
        ? "Não foi possível entrar."
        : "";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="E-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="voce@email.com"
        required
      />
      <Input
        label="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••"
        required
        error={error || undefined}
      />
      <Button
        type="submit"
        size="lg"
        loading={login.isPending}
        className="w-full"
      >
        {login.isPending ? "Entrando…" : "Entrar"}
      </Button>
      <p className="rounded-lg bg-slate-50 p-3 text-center text-xs text-slate-500">
        Demo pré-preenchida: <b>demo@si.com</b> / <b>123456</b>
      </p>
    </form>
  );
}
