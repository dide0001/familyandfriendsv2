import styles from "./list.module.css";

export default function List({ dogs = [] }) {
  if (!dogs.length) {
    return <p>No dogs found.</p>;
  }

  return (
    <section className={styles.dogList}>
      {dogs.map((dog) => (
        <article
          key={dog.id}
          className={styles.dogCard}
        >
          <button
            className={styles.favoriteBtn}
            aria-label={`Save ${dog.name}`}
          >
            ☆
          </button>

          <div className={styles.dogImageWrapper}>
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
      ))}
    </section>
  );
}
