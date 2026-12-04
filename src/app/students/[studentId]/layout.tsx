import Link from "next/link";
import type { ReactNode } from "react";

export default function StudentDetailLayout({ children, }:{ children: ReactNode; }){
    return (
        <div className="space-y-6">
            <nav aria-label="Navegação de detalhes">
                <Link
                    href="/students"
                    className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                    Voltar para a listagem
                </Link>
            </nav>
            {children}
        </div>
    );
}