"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  KanbanSquare,
  CalendarCheck,
  Building2,
  Users,
  Zap,
  Settings,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { Avatar } from "@/shared/ui";
import { cn } from "@/shared/lib/cn";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/board", label: "Funil de Leads", icon: KanbanSquare },
  { href: "/agenda", label: "Agenda", icon: CalendarCheck },
  { href: "/properties", label: "Imóveis", icon: Building2 },
  { href: "/team", label: "Equipe", icon: Users },
  { href: "/automations", label: "Automações", icon: Zap },
  { href: "/settings", label: "Configurações", icon: Settings },
];

function Brand({ compact }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 px-1.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white shadow-sm">
        SI
      </span>
      {!compact && (
        <span className="whitespace-nowrap text-sm font-semibold leading-tight text-slate-800">
          Soluções
          <br />
          Imobiliárias
        </span>
      )}
    </Link>
  );
}

function NavLinks({ vertical }: { vertical?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex gap-1", vertical ? "flex-col" : "flex-row")}>
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            title={label}
            className={cn(
              "group/link relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
              active
                ? "bg-brand-50 text-brand-700"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800",
            )}
          >
            {active && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 -z-10 rounded-xl bg-brand-50"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <Icon className="h-[18px] w-[18px] shrink-0" />
            <span className="whitespace-nowrap">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function UserCard() {
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
      <Avatar name={user.name} />
      <div className="min-w-0 flex-1 overflow-hidden">
        <p className="truncate text-sm font-medium text-slate-800">{user.name}</p>
        <p className="truncate text-xs text-slate-400">{user.email}</p>
      </div>
      <button
        onClick={logout}
        className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-red-500"
        aria-label="Sair"
        title="Sair"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      {/* Sidebar retrátil (desktop): w-16 → expande no hover, sobreposta */}
      <aside
        className={cn(
          "group fixed left-0 top-0 z-40 hidden h-screen w-16 flex-col gap-6 overflow-hidden border-r border-slate-200 bg-white p-3 shadow-sm",
          "transition-[width] duration-200 ease-out hover:w-64 hover:shadow-xl md:flex",
        )}
      >
        <div className="pt-2">
          {/* Logo compacto colapsado, completo no hover */}
          <div className="group-hover:hidden">
            <Brand compact />
          </div>
          <div className="hidden group-hover:block">
            <Brand />
          </div>
        </div>
        <div className="flex-1">
          <NavLinks vertical />
        </div>
        <UserCard />
      </aside>

      {/* Topbar mobile */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:hidden">
        <Brand />
        <div className="flex items-center gap-2 overflow-x-auto">
          <NavLinks />
        </div>
      </header>

      {/* Conteúdo: deslocado pela largura colapsada da sidebar */}
      <main className="min-w-0 md:pl-16">{children}</main>
    </div>
  );
}
