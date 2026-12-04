import Link  from "next/link";

export default function NotFound(){
    return(
        <main className="mx-auto max-w-2xl p-6 text-center">
            <h1 className="text-4xl font-bold text-texto">404</h1>
            <p className="mt-2 text-texto-suave">Página não encontrada.</p>
            <Link
                href="/students"
                className="mt-6 inline-block rounded-padrao bg-primario px-4 py-2 text-white hover: bg-primario-hover"
            >
                Voltar para alunos
            </Link>
        </main>
    );
}