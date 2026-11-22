import { Clock, Landmark, MapPin } from "lucide-react";
import strings from "@/content/en/dashboard.json";
import { EmptyState, PageHeader } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";
import { format } from "@/lib/merge";

export default async function RoutesPage() {
  await requireUser();
  const { routes } = (await getAdminData()).data;
  const s = strings.routes;

  return (
    <div className="space-y-6">
      <PageHeader title={s.title} subtitle={format(s.count, { n: routes.length })} />
      {!routes.length ? (
        <EmptyState>{s.empty}</EmptyState>
      ) : (
        <div className="space-y-4">
          {routes.map((r) => (
            <div key={r.slug} className="temple-card-shadow rounded-xl border border-border bg-card p-6">
              <h3 className="mb-2 font-display text-xl font-semibold">{r.name}</h3>
              {r.description && <p className="mb-4 text-sm text-muted-foreground">{r.description}</p>}
              <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                {r.distance && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> {r.distance}
                  </div>
                )}
                {r.duration && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" aria-hidden="true" /> {r.duration}
                  </div>
                )}
                {r.states?.length > 0 && (
                  <div className="col-span-2 flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-primary" aria-hidden="true" /> {r.states.join(", ")}
                  </div>
                )}
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{s.temples}</span>{" "}
                {[...(r.stops ?? []), ...(r.temples ?? [])].filter((v, i, a) => a.indexOf(v) === i).join(", ") || "—"}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
