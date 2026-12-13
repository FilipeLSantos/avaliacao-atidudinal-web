import { cva } from "class-variance-authority";
import type { StatusEstudante, Student } from "@/types/domain";
import { ROTULOS_STATUS, StatusBadge } from "@/components/ui/status-badge";
import { StudentAvatar } from "@/components/students/student-avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

const cardVariants = cva(
  "flex h-full flex-col justify-between overflow-hidden rounded-cartao border border-borda bg-superficie shadow-xs transition-all duration-150 group-hover:-translate-y-0.5 group-hover:shadow-md",
  {
    variants: {
      status: {
        ATIVO: "group-hover:border-sucesso-borda",
        INATIVO: "group-hover:border-neutro-borda",
        TRANSFERIDO: "group-hover:border-alerta-borda",
      },
    },
  },
);

const faixaStatusVariants = cva("h-1 w-full transition-opacity duration-150", {
  variants: {
    status: {
      ATIVO: "bg-sucesso-texto/75 group-hover:bg-sucesso-texto",
      INATIVO: "bg-neutro-texto/50 group-hover:bg-neutro-texto",
      TRANSFERIDO: "bg-alerta-texto/80 group-hover:bg-alerta-texto",
    },
  },
});

const corLinkStatus: Record<StatusEstudante, string> = {
  ATIVO: "text-destaque",
  INATIVO: "text-texto-suave group-hover:text-texto",
  TRANSFERIDO: "text-alerta-texto",
};

type StudentCardProps = {
  student: Student;
  onSelect?: (id: string) => void;
  className?: string;
};

export function StudentCard({
  student,
  onSelect,
  className,
}: StudentCardProps): React.JSX.Element {
  const statusTexto = ROTULOS_STATUS[student.status];

  return (
    <article
      aria-label={`Estudante ${student.nome}, matrícula ${student.matricula}, status ${statusTexto}`}
      className={cn(cardVariants({ status: student.status }), className)}
    >
      <span
        aria-hidden="true"
        className={faixaStatusVariants({ status: student.status })}
      />

      <div className="flex flex-1 flex-col justify-between p-cartao">
        <header className="flex items-center gap-4">
          <StudentAvatar
            id={student.id}
            matricula={student.matricula}
            nome={student.nome}
            status={student.status}
            size="md"
          />

          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 font-display text-base font-bold leading-snug text-texto">
              {student.nome}
            </h3>
            <p className="mt-1 truncate font-mono text-xs text-texto-suave">
              Matrícula{" "}
              <span className="font-medium text-texto">{student.matricula}</span>
            </p>
          </div>
        </header>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-borda pt-3.5">
          <StatusBadge status={student.status} size="sm" />

          {onSelect ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelect(student.id)}
              aria-label={`Ver detalhes de ${student.nome}`}
            >
              Ver detalhes
            </Button>
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                "shrink-0 text-xs font-semibold transition-transform duration-150 group-hover:translate-x-0.5",
                corLinkStatus[student.status],
              )}
            >
              Detalhes →
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
