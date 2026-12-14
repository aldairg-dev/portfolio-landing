export default function Loading() {
  return (
    <main
      className="container mx-auto max-w-4xl px-4 py-16"
      aria-busy="true"
      aria-label="Cargando servicio"
    >
      <div className="mb-8 h-5 w-36 animate-pulse rounded bg-muted" />
      <div className="mb-10 space-y-4">
        <div className="h-6 w-48 animate-pulse rounded bg-muted" />
        <div className="h-12 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-7 w-2/3 animate-pulse rounded bg-muted" />
      </div>
      <div className="mb-10 space-y-3">
        <div className="h-5 w-full animate-pulse rounded bg-muted" />
        <div className="h-5 w-5/6 animate-pulse rounded bg-muted" />
      </div>
      <div className="mb-10 space-y-4 rounded-xl border p-6">
        <div className="h-7 w-40 animate-pulse rounded bg-muted" />
        <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
      </div>
    </main>
  );
}
