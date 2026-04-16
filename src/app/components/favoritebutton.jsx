"use client";

import { useEffect, useState } from "react";

export default function FavoriteButton({ dog }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("favoriteDogs") || "[]"
    );
    setFavorites(saved);
  }, []);

  const isFavorite = favorites.some(
    (d) => String(d.id) === String(dog.id)
  );

  function toggleFavorite(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const saved = JSON.parse(
      localStorage.getItem("favoriteDogs") || "[]"
    );

    const updated = isFavorite
      ? saved.filter(
          (d) => String(d.id) !== String(dog.id)
        )
      : [...saved, dog];

    localStorage.setItem(
      "favoriteDogs",
      JSON.stringify(updated)
    );
    setFavorites(updated);
  }

  return (
    <button
      onClick={toggleFavorite}
      className="text-2xl"
      aria-label={
        isFavorite
          ? "Remove favorite"
          : "Add favorite"
      }
    >
      {isFavorite ? "★" : "☆"}
    </button>
  );
}
