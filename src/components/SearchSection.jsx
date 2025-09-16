export default function SearchSection({ children }) {
  return (
    <section
      id="search"
      className="
        relative scroll-mt-28
        overflow-hidden rounded-3xl
        bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600
        text-white
        shadow-xl ring-1 ring-white/10
        p-6 md:p-8
      "
    >
      {/* soft glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-white/10 blur-3xl" />

      {/* heading row */}
      <div className="relative z-10 mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="inline-flex items-center justify-center size-8 rounded-full bg-white/20 backdrop-blur text-white text-lg"
            title="Search"
          >
            🔎
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Ask a Question
          </h2>
        </div>

        <span className="shrink-0 rounded-full bg-white/90 text-blue-700 text-xs font-semibold px-3 py-1 ring-1 ring-white/30">
          Primary
        </span>
      </div>

      <p className="relative z-10 text-white/90 text-sm md:text-base mb-5 max-w-3xl">
        This is the main entry point. Type an ecological question and submit.
        (RAG connection comes next.)
      </p>

      {/* inner white card for the input */}
      <div
        className="
          relative z-10 rounded-2xl bg-white text-slate-800
          ring-2 ring-white/40 shadow-lg p-4 md:p-5
        "
      >
        {children}
      </div>
    </section>
  );
}
