import PageShell from "@/components/pages/PageShell";
import PlanYatraForm from "@/components/planner/PlanYatraForm";
import { getPlanYatraPage } from "@/lib/content";
import { pageAlternates } from "@/i18n/metadata";

export async function generateMetadata() {
  const page = await getPlanYatraPage();
  return { title: page.seo.title, description: page.seo.description, alternates: await pageAlternates("/plan-yatra") };
}

export default async function PlanYatraPage() {
  const page = await getPlanYatraPage();
  return (
    <PageShell eyebrow={page.eyebrow} heading={page.heading} intro={page.intro}>
      <PlanYatraForm config={page.form} suggestions={page.suggestions} />
    </PageShell>
  );
}
