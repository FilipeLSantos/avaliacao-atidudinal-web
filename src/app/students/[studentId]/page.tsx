import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import type { StatusEstudante } from "@/types/domain";
import { ROTULOS_STATUS, StatusBadge } from "@/components/ui/status-badge";
import { StudentAvatar } from "@/components/students/student-avatar";
import { cn } from "@/lib/utils/cn";

type StudentDetailPageProps = {
  params: Promise<{ studentId: string }>;
};

const faixaDetalheStatus: Record<StatusEstudante, string> = {
  ATIVO: "bg-sucesso-texto",
  INATIVO: "bg-neutro-texto",
  TRANSFERIDO: "bg-alerta-texto",
};

// quebra direto na string pq new Date() deslocava 1 dia por fuso
function formatarData(valor: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(valor);
  if (!m) return valor;
  const [, ano, mes, dia] = m;
  return `${dia}/${mes}/${ano}`;
}

function formatarDataHora(valor: string): string {
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return valor;
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo",
  }).format(data);
}

export default async function StudentDetailPage({
  params,
}: StudentDetailPageProps) {
  const { studentId } = await params;
  const estudante = await getStudent(studentId);

  if (!estudante) {
    notFound();
  }

  return (
    <article className="overflow-hidden rounded-cartao border border-borda bg-superficie shadow-sm">
      <div
        aria-hidden="true"
        className={cn("h-1.5 w-full", faixaDetalheStatus[estudante.status])}
      />

      <div className="p-cartao sm:p-8">
        <header className="flex flex-col gap-5 border-b border-borda pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">
            <StudentAvatar
              id={estudante.id}
              matricula={estudante.matricula}
              nome={estudante.nome}
              status={estudante.status}
              size="lg"
              priority
            />

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-destaque">
                Cadastro do estudante
              </p>
              <h1 className="mt-1 break-words font-display text-xl font-bold leading-tight text-texto sm:text-2xl">
                {estudante.nome}
              </h1>
              <p className="mt-1 font-mono text-sm text-texto-suave">
                Matrícula{" "}
                <span className="font-medium text-texto">
                  {estudante.matricula}
                </span>
              </p>
            </div>
          </div>

          <StatusBadge
            status={estudante.status}
            size="md"
            className="self-start sm:self-center"
          />
        </header>


        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 lg:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Matrícula
            </dt>
            <dd className="mt-1.5 font-mono text-sm font-medium text-texto">
              {estudante.matricula}
            </dd>
          </div>

          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 lg:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Status da Matrícula
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-texto">
              {ROTULOS_STATUS[estudante.status]}
            </dd>
          </div>

          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-2 lg:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Data de Nascimento
            </dt>
            <dd className="mt-1.5 font-mono text-sm font-medium text-texto">
              {formatarData(estudante.dataNascimento)}
            </dd>
          </div>

          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-2 lg:col-span-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Identificador (ID)
            </dt>
            <dd className="mt-1.5 break-all font-mono text-sm text-texto">
              {estudante.id}
            </dd>
          </div>

          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-2 lg:col-span-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Turma (ID)
            </dt>
            <dd className="mt-1.5 break-all font-mono text-sm text-texto">
              {estudante.turmaId}
            </dd>
          </div>

          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-1 lg:col-span-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Criado em
            </dt>
            <dd className="mt-1.5 font-mono text-sm text-texto">
              {formatarDataHora(estudante.criadoEm)}
            </dd>
          </div>

          <div className="rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-1 lg:col-span-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Atualizado em
            </dt>
            <dd className="mt-1.5 font-mono text-sm text-texto">
              {formatarDataHora(estudante.atualizadoEm)}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
