"use client";

import { useState } from "react";
import { Input, Button } from "@/shared/ui";
import { useRegister } from "../hooks/use-auth-mutations";

export function RegisterForm() {
  const register = useRegister();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    register.mutate({ name, email, password });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Input
        label="E-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={6}
        hint="Mínimo de 6 caracteres"
      />
      <Button
        type="submit"
        size="lg"
        loading={register.isPending}
        className="w-full"
      >
        {register.isPending ? "Criando…" : "Criar conta"}
      </Button>
    </form>
  );
}
