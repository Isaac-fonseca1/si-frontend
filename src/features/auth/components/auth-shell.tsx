import Link from "next/link";
import type { ReactNode } from "react";
import { Building2, KanbanSquare, Sparkles } from "lucide-react";

const HIGHLIGHTS = [
  { icon: KanbanSquare, text: "Funil de leads visual em Kanban" },
  { icon: Building2, text: "Portfólio de imóveis com busca" },
  { icon: Sparkles, text: "Assistente de IA que conhece seus dados" },
];

/** Layout split-screen reutilizado por login e cadastro. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Painel de marca */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-600 to-brand-700 p-12 text-white lg:flex">
        {/* textura decorativa */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-brand-400/30 blur-2xl" />

        <Link href="/" className="relative text-2xl font-bold tracking-tight">
          SI<span className="font-light"> · Soluções Imobiliárias</span>
        </Link>

        <div className="relative">
          <h2 className="text-3xl font-semibold leading-snug">
            Seus leads, organizados num funil que vende.
          </h2>
          <ul className="mt-8 space-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-brand-50">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-brand-200">
          Case técnico · Vaga Full Stack
        </p>
      </div>

      {/* Formulário */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>
          {children}
          <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>
        </div>
      </div>
    </div>
  );
}
