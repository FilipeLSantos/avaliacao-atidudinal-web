import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import type { StatusEstudante, Student } from "@/types/domain";

const STATUS_LABELS : Record<StatusEstudante, string>={
    ATIVO: "Ativo",
    INATIVO: "Inativo",
    TRANSFERIDO: "Transferido",
};

type StudentDetailPageProps ={
    params: Promise<{studentId: string}>;
};

export default async function StudentDetailPage({params, }: StudentDetailPageProps){
    const {studentId} =  await params;
    const student = await getStudent(studentId);

    if(!student){
        notFound();
    }

    return(
        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <header className="border-b border-slate-200 pb-4">
                <h2 className="text-xl font-bold text-slate-900">{student.nome}</h2>
                <p className="mt-1 text-sm text-slate-600">
                    Detalhes do cadastro do estudante
                </p>
            </header>

            <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                <div>
                    <dt className="text-sm font-medium text-slate-500">ID</dt>
                    <dd className="mt-1 font-mono text-sm text-slate-900">{student.id}</dd>
                </div>

                <div>
                    <dt className="text-sm font-medium text-slate-500">Matrícula</dt>
                    <dd className="mt-1 font-mono text-sm text-slate-900">
                        {student.matricula}
                    </dd>
                </div>

                <div>
                    <dt className="text-sm font-medium text-slate-500">Status</dt>
                    <dd className="mt-1 text-sm text-slate-900">
                        {STATUS_LABELS[student.status]}
                    </dd>
                </div>

                <div>
                    <dt className="text-sm font-medium text-slate-500">
                        Data de Nascimento
                    </dt>
                    <dd className="mt-1 text-sm text-slate-900">
                        {student.dataNascimento}
                    </dd>
                </div>

                <div>
                    <dt className="text-sm font-medium text-slate-500">Turma (ID)</dt>
                    <dd className="mt-1 font-mono text-sm text-slate-900">
                        {student.turmaId}
                    </dd>
                </div>

                <div>
                    <dt className="text-sm font-medium text-slate-500">Criado em</dt>
                    <dd className="mt-1 text-sm text-slate-900">{student.criadoEm}</dd>
                </div>

                <div>
                    <dt className="text-sm font-medium text-slate-500">Atualizado em</dt>
                    <dd className="mt-1 text-sm text-slate-900">
                        {student.atualizadoEm}
                    </dd>
                </div>
            </dl>
        </article>

    );
}