import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { DATASET_SCHEMA, readDatasetFresh } from "@/lib/dataset/store";
import { objectsToCsv } from "@/lib/dataset/csv";
import { itemsToRecords } from "@/lib/dataset/transform";

// BOM at the start so Excel opens Hindi and other scripts as UTF-8.
function toCsv(items, schema) {
  const { headers, records } = itemsToRecords(items, schema);
  return "﻿" + objectsToCsv(headers, records);
}

// GET /dashboard/export/<type>?format=csv|json — download a dataset.
export async function GET(request, { params }) {
  if (!(await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const { type } = await params;
  const schema = DATASET_SCHEMA.types[type];
  if (!schema) return new Response("Not found", { status: 404 });

  const items = await readDatasetFresh(type);
  const format = new URL(request.url).searchParams.get("format") === "json" ? "json" : "csv";
  const body =
    format === "json"
      ? JSON.stringify(items, null, 2)
      : toCsv(items, schema);

  return new Response(body, {
    headers: {
      "Content-Type": format === "json" ? "application/json; charset=utf-8" : "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="devlokam-${type}.${format}"`,
      "Cache-Control": "no-store",
    },
  });
}
