import Image from "next/image";
import { cn } from "@/lib/utils/cn";

type LogoMarcaProps = {
  tamanho?: "sm" | "md";
  className?: string;
};

export function LogoMarca({ tamanho = "md", className }: LogoMarcaProps) {
  const dimensao = tamanho === "sm" ? "h-9 w-9 p-1" : "h-9 w-9 p-1 sm:h-10 sm:w-10";

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-padrao bg-logo-fundo ring-1 ring-borda shadow-xs",
        dimensao,
        className,
      )}
    >
      <Image
        src="/images/logo.svg"
        alt="Logo Atitudinal"
        width={40}
        height={40}
        unoptimized
        priority
        className="h-full w-full object-contain"
      />
    </span>
  );
}
