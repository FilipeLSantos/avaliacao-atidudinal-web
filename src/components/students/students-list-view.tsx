"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  CircleCheck,
  CircleMinus,
  Search,
  Users,
  X,
} from "lucide-react";
import type { StatusEstudante, Student } from "@/types/domain";
import { useDebouncedValue } from "@/lib/hooks/use-debounced-value";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { ROTULOS_STATUS } from "@/components/ui/status-badge";
import { StudentCard } from "@/components/students/student-card";
import { cn } from "@/lib/utils/cn";

type FiltroStatus = "TODOS" | StatusEstudante;

const FILTROS_STATUS: readonly { valor: FiltroStatus; rotulo: string }[] = [
  { valor: "TODOS", rotulo: "Todos" },
  { valor: "ATIVO", rotulo: ROTULOS_STATUS.ATIVO },
  { valor: "INATIVO", rotulo: ROTULOS_STATUS.INATIVO },
  { valor: "TRANSFERIDO", rotulo: ROTULOS_STATUS.TRANSFERIDO },
];

type StudentsListViewProps = {
  initialStudents: Student[];
};

function formatarContagem(n: number): string {
  return String(n).padStart(2, "0");
}

function IconeResumo({ tipo }: { tipo: FiltroStatus }): ReactNode {
  if (tipo === "ATIVO") return <CircleCheck aria-hidden="true" className="h-4 w-4" />;
  if (tipo === "INATIVO") return <CircleMinus aria-hidden="true" className="h-4 w-4" />;
  if (tipo === "TRANSFERIDO") return <ArrowLeftRight aria-hidden="true" className="h-4 w-4" />;
  return <Users aria-hidden="true" className="h-4 w-4" />;
}

export function StudentsListView({ initialStudents }: StudentsListViewProps) {
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("TODOS");

  const buscaAtrasada = useDebouncedValue(busca, 300);

  if (initialStudents.length === 0) {
    return (
      <div
        role="status"
        className="rounded-cartao border border-borda bg-superficie p-8 text-center"
      >
        <p className="font-display text-base font-semibold text-texto">
          Nenhum estudante cadastrado
        </p>
        <p className="mt-1 text-sm text-texto-suave">
          Os estudantes registrados no banco de dados aparecerão aqui.
        </p>
      </div>
    );
  }

  const totais: Record<FiltroStatus, number> = {
    TODOS: initialStudents.length,
    ATIVO: 0,
    INATIVO: 0,
    TRANSFERIDO: 0,
  };

  for (const aluno of initialStudents) {
    totais[aluno.status] += 1;
  }

  const termo = buscaAtrasada.trim().toLowerCase();

  const estudantesFiltrados = initialStudents.filter((aluno) => {
    const bateStatus =
      filtroStatus === "TODOS" || aluno.status === filtroStatus;
    const bateBusca =
      termo.length === 0 ||
      aluno.nome.toLowerCase().includes(termo) ||
      aluno.matricula.toLowerCase().includes(termo);

    return bateStatus && bateBusca;
  });

  const temFiltroAtivo = busca.trim().length > 0 || filtroStatus !== "TODOS";

  function limparFiltros(): void {
    setBusca("");
    setFiltroStatus("TODOS");
  }

  const resumo: readonly {
    valor: FiltroStatus;
    rotulo: string;
    total: number;
    faixaClass: string;
    iconeClass: string;
    ativoClass: string;
  }[] = [
    {
      valor: "TODOS",
      rotulo: "Total cadastrados",
      total: totais.TODOS,
      faixaClass: "bg-primario",
      iconeClass: "border-destaque/25 bg-primario-suave text-destaque",
      ativoClass: "border-destaque bg-primario-suave/55 shadow-sm",
    },
    {
      valor: "ATIVO",
      rotulo: "Matrículas ativas",
      total: totais.ATIVO,
      faixaClass: "bg-sucesso-texto",
      iconeClass: "border-sucesso-borda bg-sucesso-fundo text-sucesso-texto",
      ativoClass: "border-sucesso-texto bg-sucesso-fundo/50 shadow-sm",
    },
    {
      valor: "INATIVO",
      rotulo: "Inativos",
      total: totais.INATIVO,
      faixaClass: "bg-neutro-texto",
      iconeClass: "border-neutro-borda bg-neutro-fundo text-neutro-texto",
      ativoClass: "border-neutro-texto bg-neutro-fundo/65 shadow-sm",
    },
    {
      valor: "TRANSFERIDO",
      rotulo: "Transferidos",
      total: totais.TRANSFERIDO,
      faixaClass: "bg-alerta-texto",
      iconeClass: "border-alerta-borda bg-alerta-fundo text-alerta-texto",
      ativoClass: "border-alerta-texto bg-alerta-fundo/55 shadow-sm",
    },
  ];

  return (
    <section aria-labelledby="students-heading" className="space-y-6">
      <div
        role="group"
        aria-label="Resumo quantitativo de estudantes"
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {resumo.map((item) => {
          const ativo = filtroStatus === item.valor;
          return (
            <button
              key={item.valor}
              type="button"
              aria-pressed={ativo}
              onClick={() => setFiltroStatus(item.valor)}
              className={cn(
                "cursor-pointer overflow-hidden rounded-cartao border bg-superficie text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco",
                ativo
                  ? item.ativoClass
                  : "border-borda hover:border-borda-forte",
              )}
            >
              <span
                aria-hidden="true"
                className={cn("block h-1 w-full", item.faixaClass)}
              />

              <div className="flex items-start justify-between gap-2 p-3.5 sm:p-4">
                <div className="min-w-0">
                  <span className="block truncate text-xs font-medium text-texto-suave">
                    {item.rotulo}
                  </span>
                  <span className="mt-2 block font-display text-2xl font-bold tracking-tight text-texto">
                    {formatarContagem(item.total)}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-padrao border sm:h-9 sm:w-9",
                    item.iconeClass,
                  )}
                >
                  <IconeResumo tipo={item.valor} />
                </span>
              </div>
            </button>
          );
        })}
      </div>


      <div className="rounded-cartao border border-borda bg-superficie p-cartao shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <TextField
            label="Buscar estudante"
            type="search"
            value={busca}
            onChange={setBusca}
            placeholder="Pesquisar por nome ou número de matrícula..."
            variant="filled"
            size="md"
            className="flex-1"
            startIcon={<Search aria-hidden="true" className="h-4 w-4" />}
            endAdornment={
              busca.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setBusca("")}
                  aria-label="Limpar busca"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-padrao text-texto-suave transition-colors hover:bg-superficie hover:text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              ) : undefined
            }
          />

          <div
            role="group"
            aria-label="Filtrar por status da matrícula"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:shrink-0"
          >
            {FILTROS_STATUS.map((opcao) => {
              const ativo = filtroStatus === opcao.valor;
              return (
                <Button
                  key={opcao.valor}
                  variant={ativo ? "primary" : "secondary"}
                  size="md"
                  aria-pressed={ativo}
                  onClick={() => setFiltroStatus(opcao.valor)}
                  className="w-full sm:w-auto"
                >
                  {opcao.rotulo}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="students-heading"
          className="font-display text-lg font-bold text-texto"
        >
          Estudantes{" "}
          <span className="font-mono text-sm font-medium text-texto-suave">
            ({estudantesFiltrados.length}
            {temFiltroAtivo ? ` de ${initialStudents.length}` : ""})
          </span>
        </h2>

        {temFiltroAtivo && (
          <Button variant="ghost" size="sm" onClick={limparFiltros}>
            Limpar filtros
          </Button>
        )}
      </div>

      {estudantesFiltrados.length === 0 ? (
        <div
          role="status"
          className="rounded-cartao border border-borda bg-superficie p-8 text-center"
        >
          <p className="font-display text-base font-semibold text-texto">
            Nenhum estudante encontrado
          </p>
          <p className="mt-1 text-sm text-texto-suave">
            Tente ajustar o termo de busca ou o filtro de status selecionado.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={limparFiltros}
            className="mt-4"
          >
            Limpar filtros
          </Button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {estudantesFiltrados.map((aluno) => (
            <li key={aluno.id}>
              <Link
                href={`/students/${aluno.id}`}
                className="group block h-full rounded-cartao focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
              >
                <StudentCard student={aluno} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
