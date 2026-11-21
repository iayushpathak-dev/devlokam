import PilgrimageGuide, { pilgrimageMetadata } from "@/components/pilgrimage/PilgrimageGuide";

export const metadata = pilgrimageMetadata("char-dham");

export default function CharDhamPage() {
  return <PilgrimageGuide slug="char-dham" />;
}
