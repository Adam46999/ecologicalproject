/**
 * Simple glossary list: [{ term, def }]
 */
export default function Glossary({ items = [] }) {
  if (!items.length) return null;
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {items.map((g) => (
        <li
          key={g.term}
          className="rounded-xl bg-white ring-1 ring-gray-100 p-4"
        >
          <div className="text-sm">
            <span className="font-semibold">{g.term}</span>
            <span className="mx-1 text-gray-400">—</span>
            <span className="text-gray-700">{g.def}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
