"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { tokenStore } from "@/shared/api/http";
import { queryKeys } from "@/shared/api/query-keys";
import { authApi } from "../api/auth.api";
import type { AuthUser } from "../types";

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  setSession: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  // Token espelhado em estado para reativar a query ao logar/deslogar.
  const [token, setToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setToken(tokenStore.get());
    setHydrated(true);
  }, []);

  // Busca/valida o usuário autenticado enquanto houver token.
  const { data: user, isLoading } = useQuery({
    queryKey: queryKeys.me,
    queryFn: authApi.me,
    enabled: hydrated && !!token,
    retry: false,
    staleTime: 5 * 60_000,
  });

  const setSession = useCallback(
    (newToken: string, newUser: AuthUser) => {
      tokenStore.set(newToken);
      setToken(newToken);
      queryClient.setQueryData(queryKeys.me, newUser);
      router.push("/dashboard");
    },
    [queryClient, router],
  );

  const logout = useCallback(() => {
    tokenStore.clear();
    setToken(null);
    queryClient.clear();
    router.push("/login");
  }, [queryClient, router]);

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
        // "carregando" enquanto hidrata ou busca o usuário com token presente
        isLoading: !hydrated || (!!token && isLoading),
        setSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de <AuthProvider>");
  return ctx;
}
