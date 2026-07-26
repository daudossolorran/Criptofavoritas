import { useState, useEffect } from "react";

function useCoins(favorites = []) {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const ids = favorites.join(",");

  useEffect(() => {
    if (!ids) {
      setCoins([]);
      setError(null);
      setLoading(false);
      return;
    }

    // Impede que uma resposta antiga sobrescreva uma busca mais recente.
    let cancelled = false;

    async function fetchCoins() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&sparkline=true`
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar dados da API");
        }

        const data = await response.json();
        if (!cancelled) setCoins(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchCoins();

    return () => {
      cancelled = true;
    };
  }, [ids]);

  return { coins, loading, error };
}

export default useCoins;
