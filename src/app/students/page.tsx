import { listStudents } from "@/lib/data";
import { StudentsListView } from "@/components/students/students-list-view";

export default async function StudentsPage() {
  const estudantes = await listStudents();

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-destaque">
          Acompanhamento escolar
        </p>
        <h1 className="font-display text-2xl font-bold tracking-tight text-texto sm:text-3xl">
          Consulta de Estudantes
        </h1>
        <p className="max-w-2xl text-sm text-texto-suave">
          Visualize a relação de estudantes cadastrados e selecione um registro
          para consultar seus dados completos de matrícula.
        </p>
      </header>

      <StudentsListView initialStudents={estudantes} />
    </div>
  );
}
