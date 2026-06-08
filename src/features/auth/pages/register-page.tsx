import Link from "next/link";
import { AuthShell } from "../components/auth-shell";
import { RegisterForm } from "../components/register-form";

export function RegisterPage() {
  return (
    <AuthShell
      title="Criar conta"
      subtitle="Comece a organizar seus leads agora."
      footer={
        <>
          Já tem conta?{" "}
          <Link href="/login" className="font-medium text-brand-600">
            Entrar
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
