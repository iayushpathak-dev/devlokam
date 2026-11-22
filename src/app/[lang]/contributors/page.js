import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const generateMetadata = () => infoPageMetadata("contributors");

export default function ContributorsPage() {
  return <InfoPage pageKey="contributors" />;
}
