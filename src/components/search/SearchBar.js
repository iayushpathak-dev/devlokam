"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { DEFAULT_LOCALE, localizeHref } from "@/i18n/config";
import { Landmark, Map, MapPin, Route, Search, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const KIND_ICON = { temple: Landmark, guide: Route, state: Map, deity: Sparkles };

// Builds the suggestion index once from the data passed by the server.
function buildIndex({ temples, guides, states }) {
  const items = [];
  for (const t of temples) {
    items.push({
      id: `t-${t.id}`,
      kind: "temple",
      label: t.name,
      sublabel: `${t.city}, ${t.state}`,
      href: `/temple/${t.id}`,
      keywords: [t.name, t.city, t.state, t.deity, t.tag].map((s) => s.toLowerCase()),
    });
  }
  for (const g of guides) {
    items.push({
      id: `g-${g.slug}`,
      kind: "guide",
      label: g.title,
      sublabel: g.eyebrow,
      href: `/${g.slug}`,
      keywords: [g.title.toLowerCase(), ...g.matchTerms],
    });
  }
  for (const deity of new Set(temples.map((t) => t.deity))) {
    items.push({
      id: `d-${deity}`,
      kind: "deity",
      label: deity,
      href: `/search?deity=${encodeURIComponent(deity)}`,
      keywords: [deity.toLowerCase()],
    });
  }
  for (const s of states) {
    items.push({
      id: `s-${s}`,
      kind: "state",
      label: s,
      href: `/search?state=${encodeURIComponent(s)}`,
      keywords: [s.toLowerCase()],
    });
  }
  return items;
}

export default function SearchBar({ variant = "hero", data, labels }) {
  const router = useRouter();
  const lang = useParams()?.lang ?? DEFAULT_LOCALE;
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const listId = useId();

  const index = useMemo(() => buildIndex(data), [data]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index.filter((item) => item.keywords.some((k) => k.includes(q))).slice(0, 8);
  }, [index, query]);

  const stateMatches = useMemo(() => {
    const s = stateFilter.trim().toLowerCase();
    return s ? data.states.filter((st) => st.toLowerCase().includes(s)).slice(0, 6) : [];
  }, [data.states, stateFilter]);

  useEffect(() => {
    const onClick = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const submit = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (stateFilter.trim()) params.set("state", stateFilter.trim());
    const qs = params.toString();
    router.push(localizeHref(qs ? `/search?${qs}` : "/search", lang));
    setOpen(false);
  };

  const go = (item) => {
    router.push(localizeHref(item.href, lang));
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((v) => Math.min(suggestions.length - 1, v + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((v) => Math.max(0, v - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && suggestions[active] && !stateFilter.trim()) go(suggestions[active]);
      else submit();
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showDropdown = open && (query.trim() || stateFilter.trim());

  return (
    <div ref={rootRef} className={cn("relative", variant === "hero" ? "max-w-2xl" : "mx-auto max-w-xl")}>
      <div className="rounded-2xl bg-card/95 p-2 shadow-card backdrop-blur-md">
        <div className="flex flex-col gap-2 md:flex-row">
          <div className="flex flex-1 items-center gap-3 px-4 py-3">
            <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onKeyDown}
              placeholder={labels.placeholder}
              aria-label={labels.placeholder}
              role="combobox"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-expanded={Boolean(showDropdown)}
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="my-2 hidden w-px bg-border md:block" />
          <div className="flex items-center gap-3 px-4 py-3 md:max-w-[180px]">
            <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <input
              type="text"
              value={stateFilter}
              onChange={(e) => {
                setStateFilter(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onKeyDown}
              placeholder={labels.statePlaceholder}
              aria-label={labels.stateFilterLabel}
              className="w-full flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
          <Button variant="saffron" size="lg" className="md:px-8" onClick={submit}>
            {labels.submitLabel}
          </Button>
        </div>
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 z-50 mt-2 animate-fade-up overflow-hidden rounded-2xl border border-border/60 bg-popover text-left text-popover-foreground shadow-card">
          {stateMatches.length > 0 && (
            <div className="border-b border-border/60">
              <div className="px-4 pb-1 pt-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {labels.statesLabel}
              </div>
              <ul>
                {stateMatches.map((st) => (
                  <li key={st}>
                    <button
                      type="button"
                      onClick={() => setStateFilter(st)}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-smooth hover:bg-accent/15"
                    >
                      <Map className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span className="flex-1">{st}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {suggestions.length > 0 ? (
            <ul id={listId} className="max-h-90 overflow-y-auto py-1">
              {suggestions.map((item, i) => {
                const KindIcon = KIND_ICON[item.kind];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(item)}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-3 text-left transition-smooth",
                        i === active ? "bg-accent/15" : "hover:bg-accent/10",
                      )}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <KindIcon className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium text-foreground">{item.label}</div>
                        {item.sublabel && <div className="truncate text-xs text-muted-foreground">{item.sublabel}</div>}
                      </div>
                      <span className="shrink-0 text-[10px] uppercase tracking-wider text-muted-foreground">
                        {labels.kinds[item.kind]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : query.trim() ? (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              <Sparkles className="mr-1 inline h-4 w-4 text-primary" aria-hidden="true" />
              {labels.noMatches}
            </div>
          ) : null}

          <button
            type="button"
            onClick={submit}
            className="flex w-full items-center gap-2 border-t border-border/60 px-4 py-3 text-left text-xs font-medium text-primary transition-smooth hover:bg-accent/10"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            {labels.seeAll} “{query || stateFilter}”
          </button>
        </div>
      )}
    </div>
  );
}
