import { useState, useEffect } from "react";

function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : ["bitcoin", "ethereum", "solana"];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function addFavorite(coinId) {
    if (!favorites.includes(coinId)) {
      setFavorites([...favorites, coinId]);
    }
  }

  function removeFavorite(coinId) {
    setFavorites(favorites.filter((id) => id !== coinId));
  }

  return { favorites, addFavorite, removeFavorite };
}

export default useFavorites;