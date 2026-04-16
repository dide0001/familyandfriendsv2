import FavoriteButton from "../../components/favoritebutton";
async function getDogs() {
  const apiKey = process.env.DOG_API_KEY;

  const res = await fetch(
    "https://api.thedogapi.com/v1/breeds",
    {
      headers: apiKey
        ? {
            "x-api-key": apiKey,
          }
        : undefined,
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return [];
  }

  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export default async function DogPage({
  params,
}) {
  const { id } = await params;
  const dogs = await getDogs();

  const dog = dogs.find(
    (d) => String(d.id) === String(id)
  );

  if (!dog) {
    return (
      <main className="text-black">
        Dog not found
      </main>
    );
  }

  const traits =
    dog.temperament?.split(",") || [];
  const bgClasses = [
    "bg-[#ACD7FF]",
    "bg-[#EDA8B3]",
    "bg-[#C5E59C]",
    "bg-[#F1E689]",
  ];

  return (
    <main className="text-black p-4 pb-28 max-w-md mx-auto">
      <div className="bg-pink-300 rounded-3xl overflow-hidden">
        <img
          src={dog.image?.url}
          alt={dog.name}
          className="w-full h-[400px] object-cover"
        />
      </div>

      <div className="flex items-center justify-between gap-4 mt-4">
        <h1 className="text-3xl font-bold">
          {dog.name}
        </h1>

        <FavoriteButton dog={dog} />
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        {traits.slice(0, 4).map((trait, i) => (
          <span
            key={i}
            className={`${bgClasses[i % 4]} px-3 py-1 rounded-full text-sm`}
          >
            {trait.trim()}
          </span>
        ))}
      </div>

      <h2 className="mt-6 text-sm text-gray-500">
        Breed description
      </h2>

      <p className="mt-1 text-gray-700">
        {dog.description}
      </p>

      <h2 className="mt-6 text-sm text-gray-500">
        Breed history
      </h2>

      <p className="mt-1 text-gray-700">
        {dog.history}
      </p>
    </main>
  );
}
