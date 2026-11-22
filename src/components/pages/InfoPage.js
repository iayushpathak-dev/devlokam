import PageShell from "./PageShell";
import ContentBlocks from "./ContentBlocks";
import { getInfoPage } from "@/lib/content";
import { pageAlternates } from "@/i18n/metadata";

export async function infoPageMetadata(key) {
  const page = await getInfoPage(key);
  return { title: page.seo.title, description: page.seo.description, alternates: await pageAlternates(`/${key}`) };
}

// Renders any page defined in src/content/<locale>/pages/<key>.json with a "blocks" array.
export default async function InfoPage({ pageKey }) {
  const page = await getInfoPage(pageKey);
  return (
    <PageShell eyebrow={page.eyebrow} heading={page.heading} intro={page.intro}>
      <ContentBlocks blocks={page.blocks} />
    </PageShell>
  );
}
