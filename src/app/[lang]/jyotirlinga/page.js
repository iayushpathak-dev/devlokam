import PilgrimageGuide, { pilgrimageMetadata } from "@/components/pilgrimage/PilgrimageGuide";

export const generateMetadata = () => pilgrimageMetadata("jyotirlinga");

export default function JyotirlingaPage() {
  return <PilgrimageGuide slug="jyotirlinga" />;
}
