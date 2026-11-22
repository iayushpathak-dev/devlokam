// Reads and writes the CSV-backed datasets in /data/*.json.
// These files are the source of truth for temples, cities, states, deities,
// festivals and routes. See docs/DASHBOARD.md.
import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import schema from "@/content/dataset-schema.json";

export const DATASET_SCHEMA = schema;
export const DATASET_TYPES = Object.keys(schema.types);

// Resolved at runtime from the project root; turbopackIgnore stops the
// bundler from tracing the whole project because of this dynamic path.
const fileOf = (type) => path.join(/* turbopackIgnore: true */ process.cwd(), schema.dataDir, schema.types[type].file);
export const datasetTag = (type) => `dataset-${type}`;

// Cached until a dashboard upload calls updateTag(datasetTag(type)).
export async function readDataset(type) {
  "use cache";
  cacheLife("max");
  cacheTag(datasetTag(type));
  return readDatasetFresh(type);
}

// Uncached read: used by the dashboard and imports so they never merge into
// stale data.
export async function readDatasetFresh(type) {
  if (!schema.types[type]) throw new Error(`Unknown dataset: ${type}`);
  try {
    const data = JSON.parse(await fs.readFile(fileOf(type), "utf8"));
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

// Atomic write: temp file + rename, so a crash never leaves half a file.
export async function writeDataset(type, items) {
  const file = fileOf(type);
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(items, null, 2) + "\n", "utf8");
  await fs.rename(tmp, file);
}
