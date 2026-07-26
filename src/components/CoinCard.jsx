function CoinCard({ coin, onRemove }) {
  // A API pode devolver null nesses campos para moedas menos negociadas.
  const price = coin.current_price;
  const change = coin.price_change_percentage_24h;
  const isUp = change >= 0;

  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 transition-colors hover:border-slate-700">
      <img src={coin.image} alt={coin.name} className="h-10 w-10 shrink-0" />

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-slate-100">{coin.name}</h3>
        <p className="text-sm text-slate-400">
          {price == null ? "—" : `$${price.toLocaleString()}`}
        </p>
      </div>

      {change == null ? (
        <p className="text-sm font-medium text-slate-500">—</p>
      ) : (
        <p
          className={`text-sm font-medium tabular-nums ${
            isUp ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {isUp ? "+" : ""}
          {change.toFixed(2)}%
        </p>
      )}

      <button
        onClick={() => onRemove(coin.id)}
        className="rounded-md border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-red-500/50 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500/40"
      >
        Remover
      </button>
    </div>
  );
}

export default CoinCard;
