import strings from "@/content/en/dashboard.json";
import { EmptyState, PageHeader, pill } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";
import { format } from "@/lib/merge";

export default async function FestivalsPage() {
  await requireUser();
  const { festivals } = (await getAdminData()).data;
  const s = strings.festivals;

  return (
    <div className="space-y-6">
      <PageHeader title={s.title} subtitle={format(s.count, { n: festivals.length })} />
      {!festivals.length ? (
        <EmptyState>{s.empty}</EmptyState>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {festivals.map((f) => (
            <div
              key={f.slug}
              className="temple-card-shadow rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold">{f.name}</h3>
                {f.month && <span className={pill}>{f.month}</span>}
              </div>
              {f.description && <p className="mb-3 text-sm text-muted-foreground">{f.description}</p>}
              <div className="space-y-1 text-xs">
                <p>
                  <span className="font-medium text-foreground">{s.temples}</span>{" "}
                  <span className="text-muted-foreground">{(f.temples ?? []).join(", ") || "—"}</span>
                </p>
                <p>
                  <span className="font-medium text-foreground">{s.slug}</span>{" "}
                  <span className="font-mono text-muted-foreground">
                    {s.slugPrefix}
                    {f.slug}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
