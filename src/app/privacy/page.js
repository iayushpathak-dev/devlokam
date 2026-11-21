import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const metadata = infoPageMetadata("privacy");

export default function PrivacyPage() {
  return <InfoPage pageKey="privacy" />;
}
