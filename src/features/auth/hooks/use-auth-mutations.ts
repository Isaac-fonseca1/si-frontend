"use client";

import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";
import { useAuth } from "./use-auth";

/** Mutation de login: ao concluir, grava a sessão e redireciona. */
export function useLogin() {
  const { setSession } = useAuth();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (res) => setSession(res.access_token, res.user),
  });
}

/** Mutation de cadastro: idem login. */
export function useRegister() {
  const { setSession } = useAuth();
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (res) => setSession(res.access_token, res.user),
  });
}
