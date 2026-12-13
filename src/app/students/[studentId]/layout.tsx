import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export default function StudentDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <nav aria-label="Navegação de detalhes">
        <Link
          href="/students"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-ml-3",
          )}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Voltar para a listagem
        </Link>
      </nav>

      {children}
    </div>
  );
}
