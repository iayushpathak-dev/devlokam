import { Download } from "lucide-react";
import strings from "@/content/en/dashboard.json";
import ImportForm from "@/components/dashboard/ImportForm";
import { Card, PageHeader, outlineButton } from "@/components/dashboard/ui";
import { getAdminData, requireUser } from "@/lib/dataset/admin";
import { DATASET_SCHEMA, DATASET_TYPES } from "@/lib/dataset/store";
import { format } from "@/lib/merge";

export default async function ImportExportPage() {
  await requireUser();
  const { data } = await getAdminData();
  const s = strings.importExport;

  // Only what the client form needs: columns + sample per type.
  const schemas = Object.fromEntries(
    DATASET_TYPES.map((t) => {
      const cols = [...new Map(DATASET_SCHEMA.types[t].columns.map((c) => [c.csv, c])).values()];
      return [t, { columns: cols.map((c) => ({ csv: c.csv, required: Boolean(c.required) })), sample: DATASET_SCHEMA.types[t].sample }];
    }),
  );

  return (
    <div className="space-y-8">
      <PageHeader title={s.title} subtitle={s.subtitle} />

      <ImportForm
        types={DATASET_TYPES}
        typeLabels={strings.types}
        schemas={schemas}
        labels={s}
        maxUploadMb={DATASET_SCHEMA.maxUploadMb}
      />

      <Card className="p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
          <Download className="h-5 w-5 text-primary" aria-hidden="true" /> {s.downloadTitle}
        </h2>
        <div className="space-y-3">
          {DATASET_TYPES.map((type) => (
            <div
              key={type}
              className="flex flex-col items-start justify-between gap-3 rounded-lg bg-muted/30 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <span className="font-medium">{strings.types[type]}</span>
                <span className="ms-2 text-sm text-muted-foreground">
                  {format(s.records, { n: data[type].length.toLocaleString("en-IN") })}
                </span>
              </div>
              <div className="flex gap-2">
                <a href={`/dashboard/export/${type}?format=csv`} className={outlineButton}>
                  <Download className="h-4 w-4" aria-hidden="true" /> {s.csv}
                </a>
                <a href={`/dashboard/export/${type}?format=json`} className={outlineButton}>
                  <Download className="h-4 w-4" aria-hidden="true" /> {s.json}
                </a>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
