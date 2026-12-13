import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import type { StatusEstudante } from "@/types/domain";
import { obterAvatarEstudante } from "@/lib/students/student-avatars";
import { cn } from "@/lib/utils/cn";

const avatarVariants = cva(
  "relative shrink-0 overflow-hidden rounded-pilula border-2 bg-primario-suave transition-colors",
  {
    variants: {
      size: {
        md: "h-14 w-14",
        lg: "h-20 w-20 sm:h-24 sm:w-24",
      },
      status: {
        default: "border-borda group-hover:border-destaque",
        ATIVO: "border-sucesso-borda group-hover:border-sucesso-texto",
        INATIVO: "border-neutro-borda group-hover:border-neutro-texto",
        TRANSFERIDO: "border-alerta-borda group-hover:border-alerta-texto",
      },
    },
    defaultVariants: {
      size: "md",
      status: "default",
    },
  },
);

type StudentAvatarProps = {
  id: string;
  matricula: string;
  nome: string;
  size?: VariantProps<typeof avatarVariants>["size"];
  status?: StatusEstudante;
  priority?: boolean;
  className?: string;
};

export function StudentAvatar({
  id,
  matricula,
  nome,
  size = "md",
  status,
  priority = false,
  className,
}: StudentAvatarProps) {
  const src = obterAvatarEstudante(id, matricula);
  const tamanhoPx = size === "lg" ? 96 : 56;

  return (
    <span
      className={cn(
        avatarVariants({ size, status: status ?? "default" }),
        className,
      )}
    >
      <Image
        src={src}
        alt={`Retrato de ${nome}`}
        width={tamanhoPx}
        height={tamanhoPx}
        priority={priority}
        className="h-full w-full object-cover object-top"
      />
    </span>
  );
}
