import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const metadata = infoPageMetadata("about");

export default function AboutPage() {
  return <InfoPage pageKey="about" />;
}
