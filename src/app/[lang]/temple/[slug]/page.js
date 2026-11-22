import { notFound } from "next/navigation";
import TempleDetail from "@/components/temple/TempleDetail";
import { allTempleIds, getTemple, getTemplePage } from "@/lib/content";
import { pageAlternates } from "@/i18n/metadata";
import { format } from "@/lib/merge";

export async function generateStaticParams() {
  return (await allTempleIds()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [temple, page] = await Promise.all([getTemple(slug), getTemplePage()]);
  if (!temple) return {};
  const significance = temple.details?.significance;
  const description = significance
    ? format(page.meta.description, { ...temple, significance }).slice(0, 155)
    : format(page.meta.descriptionShort, temple);
  return {
    title: format(page.meta.title, temple),
    description,
    alternates: await pageAlternates(`/temple/${temple.id}`),
    openGraph: { type: "article", images: [temple.image] },
  };
}

export default async function TemplePage({ params }) {
  const { slug } = await params;
  const temple = await getTemple(slug);
  if (!temple) notFound();
  return <TempleDetail temple={temple} />;
}
