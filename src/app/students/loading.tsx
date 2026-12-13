export default function StudentsLoading() {
  return (
    <section
      role="status"
      aria-label="Carregando estudantes"
      className="space-y-6"
    >
      <div className="space-y-2">
        <div className="h-3.5 w-36 animate-pulse rounded-padrao bg-superficie-sutil" />
        <div className="h-8 w-64 animate-pulse rounded-padrao bg-superficie-sutil" />
        <div className="h-4 w-full max-w-md animate-pulse rounded-padrao bg-superficie-sutil" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-cartao border border-borda bg-superficie p-4"
          >
            <div className="h-3.5 w-24 animate-pulse rounded-padrao bg-superficie-sutil" />
            <div className="h-7 w-12 animate-pulse rounded-padrao bg-superficie-sutil" />
          </div>
        ))}
      </div>

      <div className="rounded-cartao border border-borda bg-superficie p-cartao">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="h-10 flex-1 animate-pulse rounded-padrao bg-superficie-sutil" />
          <div className="grid grid-cols-2 gap-2 sm:flex">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-10 w-full animate-pulse rounded-padrao bg-superficie-sutil sm:w-24"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="h-6 w-40 animate-pulse rounded-padrao bg-superficie-sutil" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-cartao border border-borda bg-superficie p-cartao"
          >
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 shrink-0 animate-pulse rounded-pilula bg-superficie-sutil" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-4/5 animate-pulse rounded-padrao bg-superficie-sutil" />
                <div className="h-3.5 w-28 animate-pulse rounded-padrao bg-superficie-sutil" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-borda pt-3.5">
              <div className="h-5 w-20 animate-pulse rounded-pilula bg-superficie-sutil" />
              <div className="h-3.5 w-16 animate-pulse rounded-padrao bg-superficie-sutil" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
