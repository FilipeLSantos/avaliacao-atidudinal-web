import Link  from "next/link";

export default function NotFound(){
    return(
        <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Erro 404</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Página não encontrada</h1>
            <p className="mt-2 text-sm text-slate-600">
                O recurso que você procura não existe ou foi removido.
            </p>
            <Link
                href="/students"
                className="mt-6 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
                Voltar para estudantes
            </Link>
    </main>
    );
}