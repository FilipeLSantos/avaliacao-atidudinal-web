"use client";

type StudentsErrorProps = {
    error: Error & {digest?: string};
    reset: () => void;
};

export default function StudentsError({error, reset}: StudentsErrorProps){
    return(
        <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-900"
        >
            <h2 className="text-lg font-semibold">
                Não foi possível carregar os estudantes
            </h2>

            <p className="mt-1 text-sm text-red-700">
                {error.message || "Ocorreu um erro inesperado ao buscar os dados."}
            </p>

            <button
                type="button"
                onClick={reset}
                className="mt-4 rounded-md bg-red-900 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900"
            >
                Tentar novamente
            </button>
        </div>

    );
}