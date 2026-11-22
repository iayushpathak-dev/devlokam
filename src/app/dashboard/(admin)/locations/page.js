import strings from "@/content/en/dashboard.json";
import { Card, EmptyState, PageHeader } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";
import { format } from "@/lib/merge";

function Table({ title, head, rows }) {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border bg-muted/30 p-4">
        <h2 className="font-display font-semibold">{title}</h2>
      </div>
      <div className="max-h-[560px] overflow-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-card">
            <tr className="border-b border-border">
              {head.map((h, i) => (
                <th key={h} className={`p-3 font-semibold ${i === head.length - 1 ? "text-end" : "text-start"}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells) => (
              <tr key={cells[0]} className="border-b border-border/50 hover:bg-muted/30">
                {cells.map((c, i) => (
                  <td
                    key={i}
                    className={`p-3 ${i === 0 ? "font-medium" : "text-muted-foreground"} ${i === cells.length - 1 ? "text-end font-mono" : ""}`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default async function LocationsPage() {
  await requireUser();
  const { states, cities } = await getAdminData();
  const s = strings.locations;

  return (
    <div className="space-y-8">
      <PageHeader title={s.title} subtitle={format(s.count, { states: states.length, cities: cities.length })} />
      {!states.length && !cities.length ? (
        <EmptyState>{s.empty}</EmptyState>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Table
            title={s.statesTitle}
            head={[s.state, s.cities, s.temples]}
            rows={states.map((st) => [st.name, st.cities, st.temples.toLocaleString("en-IN")])}
          />
          <Table
            title={s.citiesTitle}
            head={[s.city, s.state, s.temples]}
            rows={cities.map((c) => [c.name, c.state ?? "", c.temples.toLocaleString("en-IN")])}
          />
        </div>
      )}
    </div>
  );
}
