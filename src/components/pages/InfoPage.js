import PageShell from "./PageShell";
import ContentBlocks from "./ContentBlocks";
import { getInfoPage } from "@/lib/content";

export function infoPageMetadata(key) {
  const page = getInfoPage(key);
  return { title: page.seo.title, description: page.seo.description, alternates: { canonical: `/${key}` } };
}

// Renders any page defined in src/content/pages/<key>.json with a "blocks" array.
export default function InfoPage({ pageKey }) {
  const page = getInfoPage(pageKey);
  return (
    <PageShell eyebrow={page.eyebrow} heading={page.heading} intro={page.intro}>
      <ContentBlocks blocks={page.blocks} />
    </PageShell>
  );
}
