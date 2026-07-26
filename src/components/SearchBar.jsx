import { useState } from "react";

function SearchBar({ onAdd }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query) return;

    const response = await fetch(
      `https://api.coingecko.com/api/v3/search?query=${query}`
    );
    const data = await response.json();
    setResults(data.coins.slice(0, 5));
  }

  return (
    <div className="mb-8">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar moeda..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
        />
        <button
          type="submit"
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        >
          Buscar
        </button>
      </form>

      {results.length > 0 && (
        <ul className="mt-3 divide-y divide-slate-800 overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
          {results.map((coin) => (
            <li
              key={coin.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <span className="text-sm text-slate-200">{coin.name}</span>
              <button
                onClick={() => onAdd(coin.id)}
                className="rounded-md border border-emerald-500/40 px-3 py-1 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/10 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              >
                Adicionar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
