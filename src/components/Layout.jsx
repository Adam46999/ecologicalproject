export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-800">
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
              Ecological Q&A
            </h1>
          </div>
          <div className="text-xs md:text-sm text-gray-500">
            MVP · Visualization Only
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

      <footer className="mt-16 border-t bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-gray-500">
          © {new Date().getFullYear()} Ecological Course — MVP
        </div>
      </footer>
    </div>
  );
}
