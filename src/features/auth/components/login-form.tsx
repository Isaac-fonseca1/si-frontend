"use client";

import { useState } from "react";
import { Input, Button } from "@/shared/ui";
import { useLogin } from "../hooks/use-auth-mutations";

export function LoginForm() {
  const login = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login.mutate({ email, password });
  }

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
      />
      <Button
        type="submit"
        size="lg"
        loading={login.isPending}
        className="w-full"
      >
        {login.isPending ? "Entrando…" : "Entrar"}
      </Button>
    </form>
  );
}
