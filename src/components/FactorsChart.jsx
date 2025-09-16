import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";

/**
 * Elegant interactive chart for environmental factors.
 * data: [{ factor: string, score: number, note?: string }]
 */
export default function FactorsChart({ data = [] }) {
  const [sortBy, setSortBy] = useState("score"); // 'score' | 'factor'
  const [viewMode, setViewMode] = useState("chart"); // 'chart' | 'list'
  const [showNotes, setShowNotes] = useState(true);

  const sorted = useMemo(() => {
    const out = [...data];
    if (sortBy === "score") out.sort((a, b) => b.score - a.score);
    else out.sort((a, b) => a.factor.localeCompare(b.factor));
    return out;
  }, [data, sortBy]);

  const avg = useMemo(
    () =>
      data.length
        ? Math.round(data.reduce((s, d) => s + d.score, 0) / data.length)
        : 0,
    [data]
  );

  return (
    <div className="w-full">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
        <div></div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Sort */}
          <label htmlFor="sortBy" className="text-sm text-gray-600">
            Sort
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-gray-300 px-3 py-2 text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="score">By score (desc)</option>
            <option value="factor">By name (A–Z)</option>
          </select>

          {/* View */}
          <div className="ms-2 inline-flex rounded-xl border border-gray-300 overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode("chart")}
              className={`px-3 py-2 text-sm transition ${
                viewMode === "chart"
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-gray-50 text-gray-700"
              }`}
              aria-pressed={viewMode === "chart"}
            >
              Chart
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`px-3 py-2 text-sm border-s border-gray-300 transition ${
                viewMode === "list"
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-gray-50 text-gray-700"
              }`}
              aria-pressed={viewMode === "list"}
            >
              List
            </button>
          </div>

          {/* Notes toggle */}
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className="ms-1 rounded-xl border border-gray-300 px-3 py-2 text-sm bg-white hover:bg-gray-50 active:scale-[0.99] transition"
            aria-pressed={showNotes}
            title="Toggle notes"
          >
            {showNotes ? "Hide notes" : "Show notes"}
          </button>
        </div>
      </div>

      {/* Chart or List */}
      {viewMode === "chart" ? (
        <div className="h-80 md:h-96 rounded-3xl ring-1 ring-gray-100 bg-white">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sorted}
              margin={{ top: 10, right: 14, bottom: 10, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="factor"
                tick={{ fontSize: 12 }}
                interval={0}
                angle={-10}
                dy={10}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                cursor={{ opacity: 0.12 }}
                formatter={(v) => [v, "Score"]}
                labelFormatter={(l) => `Factor: ${l}`}
              />
              <Legend />
              {/* خط المتوسط يوضح القراءة */}
              {avg > 0 && (
                <ReferenceLine
                  y={avg}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  label={{
                    value: `Avg ${avg}`,
                    position: "right",
                    fill: "#64748b",
                    fontSize: 12,
                  }}
                />
              )}
              {/* لون واحد هادئ لأعمدة واضحة */}
              <Bar dataKey="score" fill="#60A5FA" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="rounded-3xl ring-1 ring-gray-100 bg-white p-4 md:p-5">
          <ul className="divide-y divide-gray-100">
            {sorted.map((row) => (
              <li
                key={row.factor}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                    {row.score}
                  </span>
                  <span className="font-medium">{row.factor}</span>
                </div>
                {showNotes && (
                  <p className="text-sm text-gray-600 sm:max-w-[60%]">
                    {row.note || "No note"}
                  </p>
                )}
              </li>
            ))}
          </ul>
          {avg > 0 && (
            <div className="mt-3 text-xs text-gray-500">
              Average score: {avg}
            </div>
          )}
        </div>
      )}

      {/* Notes below chart */}
      {showNotes && viewMode === "chart" && (
        <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm text-gray-700">
          {sorted.map((d) => (
            <li
              key={d.factor}
              className="flex items-start gap-2 rounded-2xl bg-gray-50 ring-1 ring-gray-100 p-3 transition hover:bg-gray-100"
            >
              <span className="mt-0.5 text-gray-400">•</span>
              <span>
                <span className="font-medium">{d.factor}:</span>{" "}
                {d.note || "No note"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
