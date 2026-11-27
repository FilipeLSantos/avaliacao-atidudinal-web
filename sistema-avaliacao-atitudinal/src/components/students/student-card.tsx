"use client";

import type { StatusEstudante, Student } from "@/types/domain";

const STATUS_LABELS = {
  ATIVO: "Ativo",
  INATIVO: "Inativo",
  TRANSFERIDO: "Transferido",
} satisfies Record<StatusEstudante, string>;

const STATUS_STYLES = {
  ATIVO: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  INATIVO: "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  TRANSFERIDO: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
} satisfies Record<StatusEstudante, string>;

type StudentCardProps = {
  student: Student;
  onSelect?: (id: string) => void;
};

export function StudentCard({
  student,
  onSelect,
}: StudentCardProps): React.JSX.Element {
  const statusLabel = STATUS_LABELS[student.status];

  return (
    <article
      aria-label={`Estudante ${student.nome}, matrícula ${student.matricula}, status ${statusLabel}`}
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
    >
      <header className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {student.nome}
        </h2>
        <span
          aria-label={`Status do estudante: ${statusLabel}`}
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[student.status]}`}
        >
          {statusLabel}
        </span>
      </header>

      <dl className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-slate-500 dark:text-slate-400">
            Matrícula
          </dt>
          <dd className="font-mono text-slate-900 dark:text-slate-100">
            {student.matricula}
          </dd>
        </div>

        <div>
          <dt className="font-medium text-slate-500 dark:text-slate-400">
            Status
          </dt>
          <dd className="text-slate-900 dark:text-slate-100">{statusLabel}</dd>
        </div>
      </dl>

      {onSelect && (
        <footer className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onSelect(student.id)}
            aria-label={`Ver detalhes de ${student.nome}`}
            className="text-sm font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400"
          >
            Ver detalhes
          </button>
        </footer>
      )}
    </article>
  );
}
