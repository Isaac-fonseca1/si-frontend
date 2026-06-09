"use client";

import { useState } from "react";
import { UserPlus, ShieldCheck } from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Select,
  Skeleton,
  Modal,
} from "@/shared/ui";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useUsers, useCreateMember } from "../hooks/use-team";
import type { Role } from "../types";

export function TeamPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";
  const { data: members = [], isLoading } = useUsers();
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-6">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Equipe</h1>
          <p className="text-sm text-slate-500">
            Corretores com acesso ao sistema.
          </p>
        </div>
        {isAdmin && (
          <Button onClick={() => setOpen(true)}>
            <UserPlus className="h-4 w-4" /> Adicionar membro
          </Button>
        )}
      </header>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {members.map((m) => (
            <Card key={m.id} className="flex items-center gap-3 p-3">
              <Avatar name={m.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-800">
                  {m.name}
                  {m.id === user?.id && (
                    <span className="ml-1 text-xs text-slate-400">(você)</span>
                  )}
                </p>
                <p className="truncate text-sm text-slate-400">{m.email}</p>
              </div>
              <Badge tone={m.role === "ADMIN" ? "brand" : "slate"}>
                {m.role === "ADMIN" && <ShieldCheck className="h-3 w-3" />}
                {m.role === "ADMIN" ? "Admin" : "Corretor"}
              </Badge>
            </Card>
          ))}
        </div>
      )}

      <AddMemberModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function AddMemberModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title="Adicionar membro">
      <AddMemberForm onClose={onClose} />
    </Modal>
  );
}

function AddMemberForm({ onClose }: { onClose: () => void }) {
  const createMember = useCreateMember();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("AGENT");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createMember.mutate(
      { name, email, password, role },
      { onSuccess: onClose },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-6">
      <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} required />
      <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          hint="Mínimo 6 caracteres"
        />
        <Select
          label="Papel"
          value={role}
          onChange={(v) => setRole(v as Role)}
          options={[
            { value: "AGENT", label: "Corretor" },
            { value: "ADMIN", label: "Admin" },
          ]}
        />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" loading={createMember.isPending}>
          Adicionar
        </Button>
      </div>
    </form>
  );
}
