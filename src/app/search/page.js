import { Suspense } from "react";

export const metadata = {
  title: "Search Temples | Devlokam",
  description: "Search 5,000+ temples across India by name, deity, city or state.",
};

// The shell is static; only the query-dependent part streams in.
export default function SearchPage({ searchParams }) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <Suspense fallback={<h1 className="text-3xl font-semibold">Search temples</h1>}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SearchResults({ searchParams }) {
  const { q } = await searchParams;
  const query = Array.isArray(q) ? q[0] : q;

  return (
    <h1 className="text-3xl font-semibold">
      {query ? `Results for “${query}”` : "All Temples"}
    </h1>
  );
}
