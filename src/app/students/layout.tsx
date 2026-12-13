import type { ReactNode } from "react";
import { GlassHeader } from "@/components/layout/glass-header";
import { Rodape } from "@/components/layout/site-footer";

export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-fundo text-texto">
      <GlassHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-secao lg:px-8">
        {children}
      </main>

      <Rodape />
    </div>
  );
}
