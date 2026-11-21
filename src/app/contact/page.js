import InfoPage, { infoPageMetadata } from "@/components/pages/InfoPage";

export const metadata = infoPageMetadata("contact");

export default function ContactPage() {
  return <InfoPage pageKey="contact" />;
}
