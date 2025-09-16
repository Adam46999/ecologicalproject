/**
 * FAQ accordion using <details>.
 * items: [{ q, a }]
 */
export default function FAQ({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details
          key={i}
          className="group rounded-xl bg-white ring-1 ring-gray-100 p-4 open:bg-gray-50"
        >
          <summary className="cursor-pointer select-none list-none font-medium tracking-tight text-gray-900 flex items-center justify-between">
            <span>{f.q}</span>
            <span className="ms-3 text-gray-400 group-open:rotate-180 transition">
              ⌄
            </span>
          </summary>
          <div className="mt-2 text-sm text-gray-700">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
