"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import strings from "@/content/en/dashboard.json";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  checkCredentials,
  createSessionToken,
  isAuthConfigured,
  verifySessionToken,
} from "@/lib/auth/session";
import { DATASET_SCHEMA, datasetTag, readDatasetFresh, writeDataset } from "@/lib/dataset/store";
import { csvToObjects } from "@/lib/dataset/csv";
import { mergeRecords } from "@/lib/dataset/transform";

const MAX_CSV_MB = DATASET_SCHEMA.maxUploadMb;

async function requireSession() {
  const session = await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) throw new Error("Not signed in");
  return session;
}

// Only allow same-site relative redirects after login (no open redirects).
const safeNext = (next) => (typeof next === "string" && next.startsWith("/dashboard") && !next.startsWith("//") ? next : "/dashboard");

export async function login(_prev, formData) {
  if (!isAuthConfigured()) return { error: strings.login.notConfigured };
  const user = checkCredentials(String(formData.get("username") ?? "").trim(), String(formData.get("password") ?? ""));
  if (!user) {
    await new Promise((r) => setTimeout(r, 500)); // slow down guessing
    return { error: strings.login.invalid };
  }
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/dashboard/login");
}

// Merge one CSV upload into data/<type>.json and refresh the website cache.
export async function importCsv(type, csvText) {
  await requireSession();
  const schema = DATASET_SCHEMA.types[type];
  if (!schema) return { ok: false, error: `Unknown dataset "${type}"` };
  if (typeof csvText !== "string" || !csvText.trim()) return { ok: false, error: "Empty file" };
  if (csvText.length > MAX_CSV_MB * 1024 * 1024) return { ok: false, error: `File larger than ${MAX_CSV_MB} MB` };

  const { headers, records } = csvToObjects(csvText);
  const existing = await readDatasetFresh(type);
  const { items, report } = mergeRecords(existing, records, schema, headers);

  if (report.added || report.updated) {
    await writeDataset(type, items);
    updateTag(datasetTag(type));
  }
  return { ok: true, report, total: items.length };
}
