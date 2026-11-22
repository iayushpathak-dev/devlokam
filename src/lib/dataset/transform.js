// Pure helpers that turn CSV records into dataset items and merge them,
// driven by src/content/dataset-schema.json. No file access here.
import { get } from "@/lib/utils";
import { normalizeHeader } from "./csv";

export const slugify = (s) =>
  String(s ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function setPath(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  keys.slice(0, -1).forEach((k) => {
    if (cur[k] == null || typeof cur[k] !== "object" || Array.isArray(cur[k])) cur[k] = {};
    cur = cur[k];
  });
  cur[keys.at(-1)] = value;
}

const splitList = (v) =>
  v
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);

function convert(raw, type) {
  if (type === "list") return splitList(raw);
  if (type === "first") return splitList(raw)[0];
  if (type === "boolean") return ["yes", "true", "1", "y", "haan"].includes(raw.trim().toLowerCase());
  if (type === "number") {
    const n = Number(raw);
    return Number.isFinite(n) ? n : undefined;
  }
  return raw;
}

// One CSV record -> partial item containing only the non-empty cells.
function recordToPatch(record, schema) {
  const patch = {};
  for (const col of schema.columns) {
    const raw = record[normalizeHeader(col.csv)];
    if (raw == null || raw === "") continue;
    const value = convert(raw, col.type);
    if (value === undefined || (Array.isArray(value) && !value.length)) continue;
    setPath(patch, col.path, value);
  }
  return patch;
}

// Deep merge where the patch wins; arrays from the patch replace old ones.
function mergeItem(base, patch) {
  const out = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    out[k] =
      v && typeof v === "object" && !Array.isArray(v) && base?.[k] && typeof base[k] === "object" && !Array.isArray(base[k])
        ? mergeItem(base[k], v)
        : v;
  }
  return out;
}

/**
 * Merge CSV records into an existing dataset.
 * Rows match on the schema key (slug, or a slug made from the name).
 * Returns { items, report: { added, updated, unchanged, skipped, errors[] } }.
 */
export function mergeRecords(existing, records, schema, headers) {
  const key = schema.key;
  const items = existing.map((x) => ({ ...x }));
  const index = new Map(items.map((x, i) => [x[key], i]));
  const report = { added: 0, updated: 0, unchanged: 0, skipped: 0, errors: [] };

  const required = schema.columns.filter((c) => c.required).map((c) => normalizeHeader(c.csv));
  const missingHeaders = required.filter((h) => !headers.includes(h));
  if (missingHeaders.length) {
    report.errors.push({ row: 1, message: `Missing required column(s): ${missingHeaders.join(", ")}` });
    return { items: existing, report };
  }

  records.forEach((record, i) => {
    const rowNo = i + 2; // +1 header, +1 for 1-based rows
    const name = record[normalizeHeader(schema.nameColumn)];
    const id = slugify(record[normalizeHeader(schema.keyColumn)] || name);
    if (!name || !id) {
      report.skipped++;
      if (report.errors.length < 25) report.errors.push({ row: rowNo, message: "Missing name" });
      return;
    }
    const patch = { ...recordToPatch(record, schema), [key]: id };

    if (index.has(id)) {
      const pos = index.get(id);
      const merged = mergeItem(items[pos], patch);
      if (JSON.stringify(merged) === JSON.stringify(items[pos])) report.unchanged++;
      else {
        items[pos] = merged;
        report.updated++;
      }
    } else {
      const created = mergeItem({ ...(schema.defaults ?? {}), [key]: id }, patch);
      index.set(id, items.push(created) - 1);
      report.added++;
    }
  });

  return { items, report };
}

// Counts for the dashboard stat cards. Cities, states and deities include
// values that only appear on temple rows (auto-derived, like the forge).
export function computeStats(data) {
  const unique = (list) => new Set(list.filter(Boolean).map((v) => String(v).toLowerCase())).size;
  const t = data.temples ?? [];
  return {
    temples: t.length,
    cities: unique([...(data.cities ?? []).map((c) => c.name), ...t.map((x) => x.city)]),
    states: unique([...(data.states ?? []).map((s) => s.name), ...t.map((x) => x.state)]),
    deities: unique([...(data.deities ?? []).map((d) => d.name), ...t.map((x) => x.deity)]),
    festivals: (data.festivals ?? []).length,
    routes: (data.routes ?? []).length,
  };
}

// Dataset items -> flat CSV records using the same column mapping (for export).
export function itemsToRecords(items, schema) {
  const headers = [...new Set(schema.columns.map((c) => normalizeHeader(c.csv)))];
  const records = items.map((item) => {
    const rec = {};
    for (const col of schema.columns) {
      const h = normalizeHeader(col.csv);
      if (rec[h]) continue; // "images" maps to two paths; keep the list one
      const v = col.path === schema.key ? item[schema.key] : get(item, col.path);
      if (v == null) continue;
      rec[h] = Array.isArray(v) ? v.join("|") : v;
    }
    const galleryCol = schema.columns.find((c) => c.type === "list" && c.csv === "images");
    if (galleryCol) {
      const g = get(item, galleryCol.path);
      rec.images = Array.isArray(g) && g.length ? g.join("|") : item.image ?? "";
    }
    return rec;
  });
  return { headers, records };
}
