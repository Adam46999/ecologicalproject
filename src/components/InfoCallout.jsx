export default function InfoCallout({ title, children }) {
  return (
    <div className="rounded-2xl bg-blue-50/60 text-blue-900 ring-1 ring-blue-100 p-4 md:p-5">
      <div className="flex items-start gap-3">
        <span aria-hidden className="text-xl">
          💡
        </span>
        <div>
          {title && (
            <h3 className="font-semibold tracking-tight mb-1">{title}</h3>
          )}
          <div className="text-sm/6">{children}</div>
        </div>
      </div>
    </div>
  );
}
