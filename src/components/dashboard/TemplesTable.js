"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { format } from "@/lib/merge";
import { pill } from "./ui";

const MAX_ROWS = 200;

export default function TemplesTable({ rows, categories, labels }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const c = labels.columns;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (t) =>
        (!q || [t.name, t.city, t.state, t.deity, t.id].some((v) => String(v ?? "").toLowerCase().includes(q))) &&
        (!category || t.tag === category),
    );
  }, [rows, query, category]);

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.search}
            aria-label={labels.search}
            className="h-10 w-full rounded-md border border-input bg-background ps-10 pe-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={labels.allCategories}
          className="h-10 rounded-lg border border-border bg-card px-4 text-foreground"
        >
          <option value="">{labels.allCategories}</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="max-h-[640px] overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-muted">
              <tr className="border-b border-border">
                <th className="p-4 text-start font-semibold">{c.name}</th>
                <th className="hidden p-4 text-start font-semibold md:table-cell">{c.deity}</th>
                <th className="hidden p-4 text-start font-semibold md:table-cell">{c.category}</th>
                <th className="hidden p-4 text-start font-semibold lg:table-cell">{c.city}</th>
                <th className="hidden p-4 text-start font-semibold lg:table-cell">{c.state}</th>
                <th className="p-4 text-start font-semibold">{c.slug}</th>
                <th className="p-4 text-center font-semibold">{c.featured}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, MAX_ROWS).map((t) => (
                <tr key={t.id} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                  <td className="p-4 font-medium">{t.name}</td>
                  <td className="hidden p-4 text-muted-foreground md:table-cell">{t.deity}</td>
                  <td className="hidden p-4 md:table-cell">{t.tag && <span className={pill}>{t.tag}</span>}</td>
                  <td className="hidden p-4 text-muted-foreground lg:table-cell">{t.city}</td>
                  <td className="hidden p-4 text-muted-foreground lg:table-cell">{t.state}</td>
                  <td className="p-4 font-mono text-xs text-muted-foreground">
                    <a
                      href={`/en/temple/${t.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-primary"
                      title={labels.view}
                    >
                      {t.id} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </td>
                  <td className="p-4 text-center text-gold-deep">{t.featured ? labels.featuredYes : ""}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-muted-foreground">
                    {labels.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {filtered.length > MAX_ROWS && (
          <p className="border-t border-border p-3 text-center text-sm text-muted-foreground">
            {format(labels.limited, { shown: MAX_ROWS, total: filtered.length.toLocaleString("en-IN") })}
          </p>
        )}
      </div>
    </>
  );
}
