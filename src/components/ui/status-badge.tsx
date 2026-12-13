import { cva, type VariantProps } from "class-variance-authority";
import type { StatusEstudante } from "@/types/domain";
import { cn } from "@/lib/utils/cn";

export const ROTULOS_STATUS = {
  ATIVO: "Ativo",
  INATIVO: "Inativo",
  TRANSFERIDO: "Transferido",
} satisfies Record<StatusEstudante, string>;

const statusBadgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-pilula border font-medium",
  {
    variants: {
      status: {
        ATIVO: "border-sucesso-borda bg-sucesso-fundo text-sucesso-texto",
        INATIVO: "border-neutro-borda bg-neutro-fundo text-neutro-texto",
        TRANSFERIDO: "border-alerta-borda bg-alerta-fundo text-alerta-texto",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      status: "ATIVO",
      size: "sm",
    },
  },
);

type StatusBadgeProps = {
  status: StatusEstudante;
  size?: VariantProps<typeof statusBadgeVariants>["size"];
  className?: string;
};

export function StatusBadge({ status, size, className }: StatusBadgeProps) {
  const rotulo = ROTULOS_STATUS[status];

  return (
    <span
      aria-label={`Status da matrícula: ${rotulo}`}
      className={cn(statusBadgeVariants({ status, size }), className)}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-pilula bg-current opacity-80"
      />
      {rotulo}
    </span>
  );
}
