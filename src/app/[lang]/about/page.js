import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const generateMetadata = () => infoPageMetadata("about");

export default function AboutPage() {
  return <InfoPage pageKey="about" />;
}
