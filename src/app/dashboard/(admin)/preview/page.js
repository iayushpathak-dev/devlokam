import strings from "@/content/en/dashboard.json";
import PreviewPanel from "@/components/dashboard/PreviewPanel";
import { PageHeader } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";
import { LOCALES } from "@/i18n/config";

export default async function PreviewPage() {
  await requireUser();
  const { temples } = (await getAdminData()).data;
  const s = strings.preview;
  return (
    <div className="space-y-6">
      <PageHeader title={s.title} subtitle={s.subtitle} />
      <PreviewPanel
        labels={s}
        temples={temples.map(({ id, name }) => ({ id, name }))}
        locales={LOCALES.map(({ code, name, nativeName }) => ({ code, name, nativeName }))}
      />
    </div>
  );
}
