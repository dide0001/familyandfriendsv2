"use client";
import { useMemo, useState } from "react";
import styles from "./list.module.css";
import Link from "next/link";
import FavoriteButton from "./favoritebutton";

export default function List({ dogs = [] }) {
  const [
    showFavoritesOnly,
    setShowFavoritesOnly,
  ] = useState(false);

  const visibleDogs = useMemo(() => {
    if (!showFavoritesOnly) return dogs;

    const saved = JSON.parse(
      localStorage.getItem("favoriteDogs") || "[]"
    );

    return dogs.filter((dog) =>
      saved.some(
        (favoriteDog) =>
          String(favoriteDog.id) ===
          String(dog.id)
      )
    );
  }, [dogs, showFavoritesOnly]);

  if (!visibleDogs.length) {
    return <p>No dogs found.</p>;
  }

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() =>
            setShowFavoritesOnly(
              !showFavoritesOnly
            )
          }
          className={`px-4 py-2 rounded-full text-sm ${
            showFavoritesOnly
              ? "bg-black text-white"
              : "bg-gray-100"
          }`}
        >
          {showFavoritesOnly
            ? "Show all"
            : "Show favorites"}
        </button>
      </div>

      <section className={styles.dogList}>
        {visibleDogs.map((dog) => (
          <Link
            href={`/dogs/${dog.id}`}
            key={dog.id}
            className={styles.dogLink}
          >
            <article
              className={`${styles.dogCard} relative`}
            >
              <div className="absolute top-3 right-3 z-10">
                <FavoriteButton dog={dog} />
              </div>
              <div
                className={styles.dogImageWrapper}
              >
                <img
                  src={dog.image?.url}
                  alt={dog.name}
                  className={styles.dogImage}
                />
              </div>

              <div className={styles.dogContent}>
                <h2>{dog.name}</h2>
                <p>{dog.breed_group || "Dog"}</p>
                <p>
                  {dog.origin || "Unknown origin"}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </>
  );
}
