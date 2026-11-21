import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const metadata = infoPageMetadata("mission");

export default function MissionPage() {
  return <InfoPage pageKey="mission" />;
}
