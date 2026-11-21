import PageShell from "@/components/pages/PageShell";
import PlanYatraForm from "@/components/planner/PlanYatraForm";
import { getPlanYatraPage } from "@/lib/content";

const page = getPlanYatraPage();

export const metadata = {
  title: page.seo.title,
  description: page.seo.description,
  alternates: { canonical: "/plan-yatra" },
};

export default function PlanYatraPage() {
  return (
    <PageShell eyebrow={page.eyebrow} heading={page.heading} intro={page.intro}>
      <PlanYatraForm config={page.form} suggestions={page.suggestions} />
    </PageShell>
  );
}
