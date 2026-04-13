import List from "./components/list";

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

export default async function Page() {
  const dogs = await getDogs();

  return (
    <main>
      <List dogs={dogs} />
    </main>
  );
}
