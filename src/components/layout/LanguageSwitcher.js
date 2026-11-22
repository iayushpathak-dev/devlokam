"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { DEFAULT_LOCALE, LOCALES, LOCALE_COOKIE, switchLocalePath } from "@/i18n/config";
import { cn } from "@/lib/utils";

// Custom listbox (a native <select> can't be styled/padded on most browsers).
// Keyboard: ↑/↓ move, Home/End jump, Enter/Space choose, Esc closes.
// Remembers the choice in a cookie that proxy.js reads on the next visit.
export default function LanguageSwitcher({ label, className }) {
  const router = useRouter();
  const pathname = usePathname();
  const current = useParams()?.lang ?? DEFAULT_LOCALE;
  const currentIndex = Math.max(0, LOCALES.findIndex((l) => l.code === current));

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(currentIndex);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();

  const choose = (code) => {
    setOpen(false);
    if (code === current) return;
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
    router.push(switchLocalePath(pathname, code) + window.location.search + window.location.hash);
  };

  const openList = () => {
    setActive(currentIndex);
    setOpen(true);
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Keep the active option scrolled into view.
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    const last = LOCALES.length - 1;
    if (e.key === "ArrowDown") setActive((i) => Math.min(last, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") choose(LOCALES[active].code);
    else if (e.key === "Escape" || e.key === "Tab") return setOpen(false);
    else return;
    e.preventDefault();
  };

  const currentLocale = LOCALES[currentIndex];
  const display = (l) => (l.nativeName === l.name ? l.name : `${l.nativeName} — ${l.name}`);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card/60 px-2.5 text-sm font-medium text-foreground/80 transition-smooth hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Globe className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        {/* Phones: short code (EN, HI…) so the logo keeps its room. */}
        <span className="uppercase sm:hidden">{currentLocale.code}</span>
        <span lang={currentLocale.code} className="hidden max-w-40 truncate sm:inline">
          {currentLocale.nativeName}
        </span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute end-0 z-50 mt-2 max-h-80 w-64 max-w-[calc(100vw-2rem)] animate-fade-up overflow-y-auto rounded-xl border border-border/60 bg-popover py-1.5 text-popover-foreground shadow-card"
        >
          {LOCALES.map((l, i) => {
            const selected = l.code === current;
            return (
              <li
                key={l.code}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={selected}
                lang={l.code}
                dir={l.dir}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()} // keep focus on the button
                onClick={() => choose(l.code)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 px-[15px] py-2 text-sm transition-colors",
                  i === active && "bg-primary/10",
                  selected ? "font-semibold text-primary" : "text-foreground",
                )}
              >
                <span className="truncate">{display(l)}</span>
                {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
