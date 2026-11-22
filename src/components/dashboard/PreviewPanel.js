"use client";

import { useState } from "react";
import { ExternalLink, Eye } from "lucide-react";
import { format } from "@/lib/merge";
import { outlineButton } from "./ui";

const selectClass = "h-10 rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
const HOME = "__home__";

// Shows the real public site (rendered from the current data) in a frame.
export default function PreviewPanel({ labels: s, temples, locales }) {
  const [page, setPage] = useState(HOME);
  const [lang, setLang] = useState(locales[0]?.code ?? "en");

  const temple = temples.find((t) => t.id === page);
  const url = temple ? `/${lang}/temple/${temple.id}` : `/${lang}`;
  const name = temple ? temple.name : s.home;

  return (
    <div className="temple-card-shadow overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <Eye className="h-5 w-5 text-primary" aria-hidden="true" />
        <select aria-label={s.page} value={page} onChange={(e) => setPage(e.target.value)} className={`${selectClass} max-w-72 flex-1`}>
          <option value={HOME}>{s.home}</option>
          {temples.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <select aria-label={s.language} value={lang} onChange={(e) => setLang(e.target.value)} className={selectClass}>
          {locales.map((l) => (
            <option key={l.code} value={l.code}>
              {l.nativeName === l.name ? l.name : `${l.nativeName} — ${l.name}`}
            </option>
          ))}
        </select>
        <a href={url} target="_blank" rel="noopener noreferrer" className={`${outlineButton} ms-auto h-10`}>
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> {s.openNew}
        </a>
      </div>
      <iframe key={url} src={url} title={format(s.frameTitle, { name })} className="h-[75vh] w-full bg-background" />
    </div>
  );
}
