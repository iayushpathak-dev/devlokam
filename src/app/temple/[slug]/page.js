import { notFound } from "next/navigation";
import { TEMPLE_SLUGS } from "@/lib/routes";

export function generateStaticParams() {
  return TEMPLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${toTitle(slug)} | Devlokam` };
}

export default async function TemplePage({ params }) {
  const { slug } = await params;
  if (!TEMPLE_SLUGS.includes(slug)) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-semibold">{toTitle(slug)}</h1>
    </main>
  );
}

function toTitle(slug) {
  return slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}
