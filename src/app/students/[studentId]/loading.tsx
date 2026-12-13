export default function StudentDetailLoading() {
  return (
    <article
      role="status"
      aria-label="Carregando detalhes do estudante"
      className="rounded-cartao border border-borda bg-superficie p-cartao shadow-sm sm:p-8"
    >
      <header className="flex flex-col gap-5 border-b border-borda pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="h-20 w-20 shrink-0 animate-pulse rounded-pilula bg-superficie-sutil sm:h-24 sm:w-24" />
          <div className="space-y-2">
            <div className="h-3.5 w-32 animate-pulse rounded-padrao bg-superficie-sutil" />
            <div className="h-7 w-48 animate-pulse rounded-padrao bg-superficie-sutil" />
            <div className="h-4 w-36 animate-pulse rounded-padrao bg-superficie-sutil" />
          </div>
        </div>
        <div className="h-7 w-24 animate-pulse rounded-pilula bg-superficie-sutil" />
      </header>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="space-y-2 rounded-padrao border border-borda bg-superficie-sutil p-4 lg:col-span-2">
          <div className="h-3 w-20 animate-pulse rounded-padrao bg-borda" />
          <div className="h-4 w-28 animate-pulse rounded-padrao bg-borda" />
        </div>
        <div className="space-y-2 rounded-padrao border border-borda bg-superficie-sutil p-4 lg:col-span-2">
          <div className="h-3 w-28 animate-pulse rounded-padrao bg-borda" />
          <div className="h-4 w-20 animate-pulse rounded-padrao bg-borda" />
        </div>
        <div className="space-y-2 rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-2 lg:col-span-2">
          <div className="h-3 w-32 animate-pulse rounded-padrao bg-borda" />
          <div className="h-4 w-24 animate-pulse rounded-padrao bg-borda" />
        </div>
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-2 rounded-padrao border border-borda bg-superficie-sutil p-4 sm:col-span-2 lg:col-span-3"
          >
            <div className="h-3 w-28 animate-pulse rounded-padrao bg-borda" />
            <div className="h-4 w-48 animate-pulse rounded-padrao bg-borda" />
          </div>
        ))}
      </div>
    </article>
  );
}
