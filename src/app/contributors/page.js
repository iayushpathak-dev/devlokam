import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const metadata = infoPageMetadata("contributors");

export default function ContributorsPage() {
  return <InfoPage pageKey="contributors" />;
}
