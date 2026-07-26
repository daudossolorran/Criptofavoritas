import useCoins from "../hooks/useCoins";
import useFavorites from "../hooks/useFavorites";
import CoinCard from "./CoinCard";
import SearchBar from "./SearchBar";

function CoinList() {
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const { coins, loading, error } = useCoins(favorites);

  return (
    <div>
      <SearchBar onAdd={addFavorite} />

      {loading && (
        <p className="py-8 text-center text-sm text-slate-400">Carregando...</p>
      )}

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && coins.length === 0 && (
        <p className="rounded-xl border border-dashed border-slate-800 px-4 py-10 text-center text-sm text-slate-400">
          Nenhuma moeda favorita. Use a busca acima para adicionar.
        </p>
      )}

      {!loading && !error && coins.length > 0 && (
        <div className="flex flex-col gap-3">
          {coins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} onRemove={removeFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CoinList;
