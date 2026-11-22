import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const generateMetadata = () => infoPageMetadata("privacy");

export default function PrivacyPage() {
  return <InfoPage pageKey="privacy" />;
}
