import Link from "next/link";
import { AuthShell } from "./auth-shell";
import { LoginForm } from "./login-form";

export function LoginPage() {
  return (
    <AuthShell
      title="Entrar"
      subtitle="Acesse seu painel de leads."
      footer={
        <>
          Não tem conta?{" "}
          <Link href="/register" className="font-medium text-brand-600">
            Cadastre-se
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
