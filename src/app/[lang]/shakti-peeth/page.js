import PilgrimageGuide, { pilgrimageMetadata } from "@/components/pilgrimage/PilgrimageGuide";

export const generateMetadata = () => pilgrimageMetadata("shakti-peeth");

export default function ShaktiPeethPage() {
  return <PilgrimageGuide slug="shakti-peeth" />;
}
