import Link from "next/link";
import { LogoMarca } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function GlassHeader() {
  return (
    <header className="sticky top-0 z-20 px-3 pt-3 sm:px-6 lg:px-8">
      <div className="lg-header-shell relative isolate mx-auto w-full max-w-5xl rounded-header border border-vidro-borda">
        <lg-panel
          aria-hidden="true"
          radius="16"
          refraction="18"
          bezel="0.42"
          curvature="3.5"
          blur="3"
          specular="0.9"
          specular-width="2"
          light-angle="-125"
          className="lg-header-surface"
        />

        <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
          <Link
            href="/students"
            className="flex min-w-0 items-center gap-2 rounded-padrao focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco sm:gap-3"
          >
            <LogoMarca />

            <div className="min-w-0">
              <span className="block truncate font-display text-base font-bold tracking-tight text-texto sm:text-lg">
                Atitudinal
              </span>
              <span className="hidden text-xs text-texto-suave sm:block">
                Gestão pedagógica · Avaliação Qualitativa
              </span>
            </div>
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
