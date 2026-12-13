import Link from "next/link";
import { GlassHeader } from "@/components/layout/glass-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-fundo text-texto">
      <GlassHeader />

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
        <div className="w-full rounded-cartao border border-borda bg-superficie p-cartao shadow-sm sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-destaque">
            Erro 404
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-texto sm:text-3xl">
            Página não encontrada
          </h1>
          <p className="mt-2 text-sm text-texto-suave">
            O recurso ou estudante que você procura não existe ou foi removido.
          </p>
          <Link
            href="/students"
            className={cn(
              buttonVariants({ variant: "primary", size: "md" }),
              "mt-6",
            )}
          >
            Voltar para estudantes
          </Link>
        </div>
      </main>
    </div>
  );
}
