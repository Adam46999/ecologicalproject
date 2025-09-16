export default function SectionCard({ title, subtitle, children, rightSlot }) {
  return (
    <section className="bg-white rounded-3xl shadow-sm ring-1 ring-gray-100 p-6 md:p-8">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          {/* ==== Title (professional, clear, with subtle accent) ==== */}
          {title && (
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="inline-flex size-2 rounded-full bg-blue-600 shadow-[0_0_0_3px] shadow-blue-100"
              />
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-900">
                {title}
              </h2>
            </div>
          )}

          {/* ==== Subtitle (calm, readable) ==== */}
          {subtitle && (
            <p className="text-sm text-slate-500 mt-2">{subtitle}</p>
          )}
        </div>

        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </div>

      {children}
    </section>
  );
}
