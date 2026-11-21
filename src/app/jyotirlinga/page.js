import PilgrimageGuide, { pilgrimageMetadata } from "@/components/pilgrimage/PilgrimageGuide";

export const metadata = pilgrimageMetadata("jyotirlinga");

export default function JyotirlingaPage() {
  return <PilgrimageGuide slug="jyotirlinga" />;
}
