export default function WorkspaceLoading() {
  return (
    <main aria-label="Cargando sección" aria-busy="true" className="mx-auto max-w-6xl animate-pulse">
      <div className="mb-8">
        <div className="h-2.5 w-28 rounded-full bg-violet-300/20" />
        <div className="mt-4 h-9 w-64 max-w-full rounded-xl bg-white/[.08]" />
        <div className="mt-3 h-3 w-80 max-w-full rounded-full bg-white/[.05]" />
      </div>
      <div className="rounded-[1.6rem] border border-violet-300/10 bg-[#11111b] p-6 sm:p-8">
        <div className="h-3 w-32 rounded-full bg-violet-300/15" />
        <div className="mt-5 h-7 w-2/3 rounded-lg bg-white/[.08]" />
        <div className="mt-4 h-3 w-full max-w-xl rounded-full bg-white/[.05]" />
        <div className="mt-2 h-3 w-4/5 max-w-lg rounded-full bg-white/[.05]" />
        <div className="mt-6 h-10 w-36 rounded-xl bg-violet-400/15" />
      </div>
      <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="min-h-52 rounded-2xl border border-white/[.07] bg-[#11111b] p-5">
            <div className="h-2 w-24 rounded-full bg-white/[.06]" />
            <div className="mt-6 h-10 w-10 rounded-xl bg-violet-300/10" />
            <div className="mt-5 h-4 w-2/3 rounded-full bg-white/[.07]" />
            <div className="mt-4 h-3 w-full rounded-full bg-white/[.04]" />
            <div className="mt-2 h-3 w-4/5 rounded-full bg-white/[.04]" />
          </div>
        ))}
      </div>
    </main>
  );
}
