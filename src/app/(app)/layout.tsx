"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { AppShell } from "@/shared/components/app-shell";
import { ChatWidget } from "@/features/chat/components/chat-widget";
import { NotificationBell } from "@/features/notifications/components/notification-bell";

/** Layout das rotas autenticadas: protege o acesso e injeta shell + chat. */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.replace("/login");
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400">
        Carregando…
      </div>
    );
  }

  return (
    <AppShell>
      <NotificationBell />
      {children}
      <ChatWidget />
    </AppShell>
  );
}
