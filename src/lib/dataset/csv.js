// Minimal RFC 4180 CSV parser/serializer (quotes, escaped quotes, commas
// and newlines inside quoted cells, CRLF). No dependencies.

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  const src = text.replace(/^﻿/, ""); // strip BOM (Excel)

  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inQuotes) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') inQuotes = false;
      else cell += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

// "Aarti Schedule" / "aartiSchedule" / "aarti-schedule" -> "aarti_schedule"
export function normalizeHeader(h) {
  return h
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
}

// Returns [{ header: value }] objects plus the normalized header list.
export function csvToObjects(text) {
  const [header = [], ...body] = parseCsv(text);
  const headers = header.map(normalizeHeader);
  const records = body.map((cells) => Object.fromEntries(headers.map((h, i) => [h, (cells[i] ?? "").trim()])));
  return { headers, records };
}

const escapeCell = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function objectsToCsv(headers, records) {
  return [headers, ...records.map((r) => headers.map((h) => r[h]))].map((r) => r.map(escapeCell).join(",")).join("\n") + "\n";
}
