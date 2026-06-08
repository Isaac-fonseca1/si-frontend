"use client";

import { useMutation } from "@tanstack/react-query";
import { toast, toastError } from "@/shared/lib/notify";
import { authApi } from "../api/auth.api";
import { useAuth } from "./use-auth";

/** Mutation de login: ao concluir, grava a sessão e redireciona. */
export function useLogin() {
  const { setSession } = useAuth();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (res) => {
      setSession(res.access_token, res.user);
      toast.success(`Bem-vindo, ${res.user.name.split(" ")[0]}!`);
    },
    onError: (e) => toastError(e, "Não foi possível entrar."),
  });
}

/** Mutation de cadastro: idem login. */
export function useRegister() {
  const { setSession } = useAuth();
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (res) => {
      setSession(res.access_token, res.user);
      toast.success("Conta criada com sucesso!");
    },
    onError: (e) => toastError(e, "Não foi possível cadastrar."),
  });
}
