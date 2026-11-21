import { notFound } from "next/navigation";
import TempleDetail from "@/components/temple/TempleDetail";
import { getTemple, getTemples } from "@/lib/content";

export function generateStaticParams() {
  return getTemples().map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const temple = getTemple(slug);
  if (!temple) return {};
  const significance = temple.details?.significance;
  const description = significance
    ? `${temple.name}, a sacred ${temple.tag} shrine of ${temple.deity} in ${temple.city}, ${temple.state}. ${significance}`.slice(0, 155)
    : `Visit ${temple.name} in ${temple.city}, ${temple.state} — a revered ${temple.tag} temple of ${temple.deity}.`;
  return {
    title: `${temple.name} Temple, ${temple.city} | Devlokam`,
    description,
    alternates: { canonical: `/temple/${temple.id}` },
    openGraph: { type: "article", images: [temple.image] },
  };
}

export default async function TemplePage({ params }) {
  const { slug } = await params;
  const temple = getTemple(slug);
  if (!temple) notFound();
  return <TempleDetail temple={temple} />;
}
