export default function StudentDetailLoading() {
  return (
    <article
      aria-label="Carregando detalhes do estudante"
      className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
    >
      <header className="space-y-2 border-b border-slate-200 pb-4">
        <div className="h-7 w-56 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
      </header>

      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-44 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </article>
  );
}
