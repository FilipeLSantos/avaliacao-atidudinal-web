"use client";

import { Button } from "@/components/ui/button";

type StudentsErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function StudentsError({ error, reset }: StudentsErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-cartao border border-perigo-borda bg-perigo-fundo p-cartao text-perigo-texto shadow-xs sm:p-6"
    >
      <p className="text-xs font-bold uppercase tracking-wider">
        Falha na consulta
      </p>
      <h2 className="mt-1 font-display text-lg font-bold">
        Não foi possível carregar os estudantes
      </h2>

      <p className="mt-2 text-sm opacity-90">
        {error.message || "Ocorreu um erro inesperado ao buscar os dados."}
      </p>

      <div className="mt-5">
        <Button variant="danger" size="md" onClick={reset}>
          Tentar novamente
        </Button>
      </div>
    </div>
  );
}
