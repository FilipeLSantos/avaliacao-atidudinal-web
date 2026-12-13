import { LogoMarca } from "@/components/layout/brand-logo";

export function Rodape() {
  return (
    <footer className="mt-8 border-t border-rodape-borda bg-rodape-fundo text-rodape-texto">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <LogoMarca tamanho="sm" className="ring-rodape-borda" />
              <div>
                <p className="font-display text-base font-bold leading-tight">
                  Atitudinal
                </p>
                <p className="text-xs opacity-80">Gestão pedagógica</p>
              </div>
            </div>
            <p className="max-w-xs text-xs leading-relaxed opacity-85">
              Plataforma de acompanhamento escolar qualitativo voltada à
              avaliação de estudantes da educação básica.
            </p>
          </div>

          <address className="space-y-2 not-italic">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider opacity-90">
              Instituição
            </h2>
            <p className="text-sm font-semibold">
              IFNMG – Campus Montes Claros
            </p>
            <p className="text-xs leading-relaxed opacity-85">
              Rua Dois, nº 300 — Village do Lago I
              <br />
              Montes Claros – MG · CEP 39404-058
            </p>
          </address>

          <div className="space-y-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider opacity-90">
              Contato e Atendimento
            </h2>
            <ul className="space-y-1.5 text-xs opacity-85">
              <li>
                <span className="font-medium opacity-100">Telefone:</span>{" "}
                <span className="font-mono">(38) 3218-4100</span>
              </li>
              <li>
                <span className="font-medium opacity-100">E-mail:</span>{" "}
                <span className="font-mono">atitudinal.moc@ifnmg.edu.br</span>
              </li>
              <li>Seg. a Sex., das 07h30 às 17h30</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-rodape-borda pt-5 text-xs opacity-80 sm:flex-row">
          <p>© 2026 Atitudinal · Todos os direitos reservados.</p>
          <p>Sistema de Avaliação Atitudinal · IFNMG Montes Claros</p>
        </div>
      </div>
    </footer>
  );
}
