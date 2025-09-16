import { useState } from "react";

/**
 * SearchBox (UI only — no network yet)
 * Props:
 *  - onSearch?: (question: string) => void
 *  - loading?: boolean
 */
export default function SearchBox({ onSearch, loading = false }) {
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");

  const examples = [
    "What temperature range most often precedes blooms?",
    "How does phosphorus relate to cyanobacteria growth?",
    "Do longer residence times increase bloom risk?",
  ];

  const submit = (e) => {
    e.preventDefault();
    const question = q.trim();

    if (question.length < 10) {
      setMsg("Please write a more specific question (at least 10 characters).");
      return;
    }
    setMsg("");
    onSearch?.(question);
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <label htmlFor="q" className="sr-only">
        Ask a question
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="q"
          type="text"
          placeholder="Ask about cyanobacteria bloom conditions…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          disabled={loading}
          className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-400 transition"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl px-5 py-3 text-sm font-medium
                     bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.99]
                     disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {loading ? "Asking…" : "Ask"}
        </button>
      </div>

      {/* helper text with examples */}
      <div className="text-xs text-gray-500">
        Try for example: <span className="italic">{examples[0]}</span>,{" "}
        <span className="italic">{examples[1]}</span>,{" "}
        <span className="italic">{examples[2]}</span>.
      </div>

      {/* inline validation / status */}
      <div
        role="status"
        aria-live="polite"
        className="text-xs text-red-600 min-h-4"
      >
        {msg}
      </div>
    </form>
  );
}
