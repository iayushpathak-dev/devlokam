import HomeSections from "@/components/home/HomeSections";
import { getHome } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HomeSections sections={getHome().sections} />
    </main>
  );
}
