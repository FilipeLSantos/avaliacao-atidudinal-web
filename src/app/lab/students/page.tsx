"use client";

import { useEffect, useState } from "react";
import type { Student } from "@/types/domain";
import { listStudents } from "@/lib/data";
import { StudentCard } from "@/components/students/student-card";

export default function StudentsPage(): React.JSX.Element {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadStudents(): Promise<void> {
      setIsLoading(true);
      setError(null);

      try {
        const data = await listStudents();

        if (!Array.isArray(data)) {
          throw new Error("Formato de dados inválido recebido da camada de consulta.");
        }

        if (!cancelled) {
          setStudents(data);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error
              ? err.message
              : "Não foi possível carregar a lista de estudantes.";
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadStudents();

    return () => {
      cancelled = true;
    };
  }, []);

  const totalStudents = students.length;

  return (
    <main className="mx-auto max-w-5xl p-6">
      <header className="mb-6 flex items-baseline justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Estudantes
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Sistema de Avaliação Atitudinal
          </p>
        </div>

        {!isLoading && !error && (
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {totalStudents} {totalStudents === 1 ? "estudante" : "estudantes"}
          </span>
        )}
      </header>

      {/* Carregamento */}
      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300"
        >
          Carregando estudantes...
        </div>
      )}

      {/* Erro */}
      {!isLoading && error !== null && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
        >
          <h2 className="font-semibold">Erro ao carregar estudantes</h2>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      )}

      {/* Vazio */}
      {!isLoading && error === null && totalStudents === 0 && (
        <div
          role="status"
          className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300"
        >
          Nenhum estudante cadastrado no momento.
        </div>
      )}

      {/* Sucesso */}
      {!isLoading && error === null && totalStudents > 0 && (
        <ul
          aria-label="Lista de estudantes"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {students.map((student) => (
            <li key={student.id}>
              <StudentCard student={student} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
