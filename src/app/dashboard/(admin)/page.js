import NextLink from "next/link";
import { Eye, Landmark, MapPin, Route, Sparkles } from "lucide-react";
import strings from "@/content/en/dashboard.json";
import Icon from "@/components/ui/Icon";
import { Card, PageHeader } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";

const STAT_CARDS = [
  { key: "temples", Icon: Landmark, color: "gradient-saffron text-primary-foreground" },
  { key: "states", Icon: MapPin, color: "bg-[hsl(140_35%_40%)] text-primary-foreground" },
  { key: "cities", Icon: MapPin, color: "bg-gold text-secondary-foreground" },
  { key: "festivals", Icon: Sparkles, color: "bg-accent text-accent-foreground" },
  { key: "routes", Icon: Route, color: "bg-maroon text-maroon-foreground" },
  { key: "pages", Icon: Eye, color: "gradient-saffron text-primary-foreground" },
];

export default async function OverviewPage() {
  await requireUser();
  const { stats } = await getAdminData();
  const s = strings.overview;

  return (
    <div className="space-y-8">
      <PageHeader title={s.title} subtitle={s.subtitle} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STAT_CARDS.map(({ key, Icon: StatIcon, color }, i) => (
          <div
            key={key}
            className="temple-card-shadow animate-fade-up rounded-xl border border-border bg-card p-6"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{s.stats[key]}</p>
                <p className="mt-2 font-display text-3xl font-bold">{stats[key].toLocaleString("en-IN")}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                <StatIcon className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-4 font-display text-xl font-semibold">{s.quickActionsTitle}</h2>
          <div className="space-y-3">
            {s.quickActions.map((a) => (
              <NextLink key={a.href} href={a.href} className="group flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-muted">
                <Icon name={a.icon} className="h-5 w-5 text-primary" />
                <span className="font-medium">{a.label}</span>
              </NextLink>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="mb-4 font-display text-xl font-semibold">{s.routesTitle}</h2>
          <div className="space-y-2 font-mono text-sm">
            {s.routes.map((r) => (
              <div key={r} className="flex items-center gap-2 rounded bg-muted/50 p-2">
                <span className="font-semibold text-primary">{s.routesMethod}</span>
                <span className="break-all text-muted-foreground">{r}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
