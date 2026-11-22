import HomeSections from "@/components/home/HomeSections";
import { getHome } from "@/lib/content";

export default async function HomePage() {
  const home = await getHome();
  return (
    <main className="flex-1">
      <HomeSections sections={home.sections} />
    </main>
  );
}
