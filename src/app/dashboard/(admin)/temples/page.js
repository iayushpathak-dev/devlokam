import NextLink from "next/link";
import { FileUp } from "lucide-react";
import strings from "@/content/en/dashboard.json";
import TemplesTable from "@/components/dashboard/TemplesTable";
import { PageHeader, primaryButton } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";
import { format } from "@/lib/merge";

export default async function TemplesPage() {
  await requireUser();
  const { temples } = (await getAdminData()).data;
  const s = strings.temples;
  const rows = temples.map(({ id, name, deity, tag, city, state, featured }) => ({ id, name, deity, tag, city, state, featured }));
  const groups = [...new Set(temples.map((t) => t.tag).filter(Boolean))].sort();

  return (
    <div className="space-y-6">
      <PageHeader
        title={s.title}
        subtitle={format(s.count, { n: temples.length.toLocaleString("en-IN") })}
        action={
          <NextLink href="/dashboard/import-export" className={primaryButton}>
            <FileUp className="h-4 w-4" aria-hidden="true" /> {s.addButton}
          </NextLink>
        }
      />
      <TemplesTable rows={rows} categories={groups} labels={s} />
      {groups.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-3 font-display font-semibold">{s.groupsTitle}</h3>
          <div className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <span key={g} className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold-deep">
                {g}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
