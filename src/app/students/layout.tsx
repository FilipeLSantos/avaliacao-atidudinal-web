import type {ReactNode} from "react";

export default function StudentsLayout({children}: {children: ReactNode}){
    return (
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            <header className="mb-8 border-b border-slate-200 pb-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Sistema de Avaliação Atitudinal
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    Consulta de estudantes e dados de matrícula
                </p>
            </header>

            <main>{children}</main>
        </div>
    );
}