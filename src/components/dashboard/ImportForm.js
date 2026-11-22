"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Download, Info, Loader2, Upload, XCircle } from "lucide-react";
import { importCsv } from "@/app/dashboard/actions";
import { format } from "@/lib/merge";
import { outlineButton } from "./ui";

function downloadSample(type, text) {
  const url = URL.createObjectURL(new Blob(["﻿" + text], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `sample-${type}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ImportForm({ types, typeLabels, schemas, labels: s, maxUploadMb }) {
  const router = useRouter();
  const fileRef = useRef(null);
  const [type, setType] = useState(types[0]);
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState(null);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file) return;
    if (!/\.csv$/i.test(file.name)) return setResult({ ok: false, error: s.notCsv });
    if (file.size > maxUploadMb * 1024 * 1024) return setResult({ ok: false, error: format(s.tooLarge, { mb: maxUploadMb }) });
    const uploadType = type;
    startTransition(async () => {
      try {
        const res = await importCsv(uploadType, await file.text());
        setResult({ ...res, type: uploadType });
        if (res.ok) router.refresh();
      } catch (err) {
        setResult({ ok: false, error: err.message });
      }
    });
  };

  const r = result?.report;
  const columns = schemas[type].columns;

  return (
    <div className="space-y-4">
      {result &&
        (result.ok ? (
          <div role="status" className="rounded-xl border border-[hsl(140_35%_40%/0.2)] bg-[hsl(140_35%_40%/0.1)] p-4 text-[hsl(140_35%_32%)]">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>{format(s.successPrefix, { type: typeLabels[result.type] })}</span>
              <span>{format(s.added, { n: r.added })}</span>
              <span>{format(s.updated, { n: r.updated })}</span>
              <span className="opacity-75">{format(s.unchanged, { n: r.unchanged })}</span>
              {r.skipped > 0 && <span className="text-destructive">{format(s.skipped, { n: r.skipped })}</span>}
            </p>
            {r.errors.length > 0 && (
              <ul className="mt-2 list-disc space-y-0.5 ps-8 text-xs text-destructive">
                {r.errors.map((e, i) => (
                  <li key={i}>{format(s.errorRow, e)}</li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div role="alert" className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            <XCircle className="h-5 w-5" aria-hidden="true" /> {format(s.failed, { message: result.error })}
          </div>
        ))}

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
          <Upload className="h-5 w-5 text-primary" aria-hidden="true" /> {s.importTitle}
        </h2>
        <div className="flex flex-col items-start gap-3 sm:flex-row">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label={s.importTitle}
            className="h-10 rounded-lg border border-border bg-background px-4 text-foreground"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {typeLabels[t]}
              </option>
            ))}
          </select>
          <input ref={fileRef} type="file" accept=".csv,text/csv" onChange={onFile} className="hidden" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={pending}
            className="gradient-saffron inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Upload className="h-4 w-4" aria-hidden="true" />}
            {pending ? s.uploading : s.chooseFile}
          </button>
          <button type="button" onClick={() => downloadSample(type, schemas[type].sample)} className={`${outlineButton} h-10`}>
            <Download className="h-4 w-4" aria-hidden="true" /> {s.sample}
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">{s.columns}:</span>{" "}
          {columns.map((c, i) => (
            <span key={c.csv}>
              <code className={c.required ? "font-semibold text-primary" : ""}>{c.csv}</code>
              {c.required && <span title={s.required}>*</span>}
              {i < columns.length - 1 && ", "}
            </span>
          ))}
        </p>

        <div className="mt-4 flex gap-2 rounded-lg bg-accent/10 p-4 text-sm text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <span className="font-semibold text-foreground">{s.howTitle}: </span>
            {s.howText}
          </p>
        </div>
      </div>
    </div>
  );
}
