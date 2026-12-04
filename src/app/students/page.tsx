import Link from "next/link";
import {listStudents} from "@/lib/data";
import type {StatusEstudante} from "@/types/domain";

const STATUS_LABELS: Record<StatusEstudante, string> = {
  ATIVO: "Ativo",
  INATIVO: "Inativo",
  TRANSFERIDO: "Transferido",
};

const STATUS_STYLES: Record<StatusEstudante, string> = {
  ATIVO: "bg-emerald-100 text-emerald-900",
  INATIVO: "bg-slate-200 text-slate-800",
  TRANSFERIDO: "bg-amber-100 text-amber-900",
};

export default async function StudentPage(){
  const students = await listStudents();

  if (students.length === 0) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
        Nenhum estudante cadastrado.
      </p>
    );
  }

  return (
    <section aria-labelledby="students-heading">
      <h2 id="students-heading" className="mb-4 text-lg font-semibold text-slate-900">
        Estudantes ({students.length})
      </h2>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <li key={student.id}>
            <Link
              href={`/students/${student.id}`}
              className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {student.nome}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[student.status]}`}
                >
                  {STATUS_LABELS[student.status]}
                </span>
              </div>

              <p className="mt-3 font-mono text-sm text-slate-600">
                Matrícula: {student.matricula}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}