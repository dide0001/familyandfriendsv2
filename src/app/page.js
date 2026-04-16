import List from "./components/list";
import { FaSearch } from "react-icons/fa";

export const dynamic = "force-dynamic";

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

  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export default async function Page({
  searchParams,
}) {
  const dogs = await getDogs();
  const params = await searchParams;
  const search = params?.search ?? "";

  const filteredDogs = dogs.filter((dog) =>
    dog.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="p-4 pb-28 max-w-md mx-auto">
      <form
        action="/"
        method="GET"
        className="flex items-center gap-3 mb-4"
      >
        <button
          type="submit"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#F2968F]"
        >
          <FaSearch className="text-sm text-white" />
        </button>

        <input
          type="text"
          name="search"
          placeholder="Search"
          defaultValue={search}
          className="flex-1 bg-gray-100 rounded-full px-8 py-3 outline-none text-sm text-black placeholder:text-gray-500"
        />
      </form>

      <List dogs={filteredDogs} />
    </main>
  );
}
