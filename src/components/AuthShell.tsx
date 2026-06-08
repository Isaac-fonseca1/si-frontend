import Link from "next/link";
import type { ReactNode } from "react";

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
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand-600 to-brand-700 p-12 text-white lg:flex">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          SI<span className="font-light"> · Soluções Imobiliárias</span>
        </Link>
        <div>
          <h2 className="text-3xl font-semibold leading-snug">
            Seus leads, organizados num funil que vende.
          </h2>
          <p className="mt-4 max-w-sm text-brand-100">
            Kanban de clientes, portfólio de imóveis e um assistente de IA para
            te ajudar a fechar negócio mais rápido.
          </p>
        </div>
        <p className="text-sm text-brand-200">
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
          <div className="mt-6 text-center text-sm text-slate-500">
            {footer}
          </div>
        </div>
      </div>
    </div>
  );
}
