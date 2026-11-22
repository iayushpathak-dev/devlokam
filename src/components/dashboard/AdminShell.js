"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

// Dark sidebar + top bar, matching the data-forge reference.
// The dashboard is not localized, so it uses next/link directly.
export default function AdminShell({ brand, nav, labels, headerRight, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {open && <div className="fixed inset-0 z-40 bg-foreground/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside
        className={cn(
          "gradient-sacred fixed start-0 top-0 z-50 flex h-screen w-64 flex-col text-primary-foreground transition-transform lg:sticky lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full rtl:translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-primary/20 p-6">
          <NextLink href="/dashboard" className="flex items-center gap-3">
            <div className="gradient-saffron flex h-10 w-10 items-center justify-center rounded-lg font-display text-lg font-bold">
              {brand.symbol}
            </div>
            <div>
              <div className="font-display text-lg font-bold text-gold-light">{brand.name}</div>
              <p className="text-xs text-primary-foreground/60">{brand.subtitle}</p>
            </div>
          </NextLink>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-1.5 hover:bg-white/10 lg:hidden"
            aria-label={labels.closeMenu}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <NextLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all",
                  active ? "bg-primary/25 text-gold-light" : "text-primary-foreground/70 hover:bg-primary/15 hover:text-gold-light",
                )}
              >
                <Icon name={item.icon} className="h-5 w-5" />
                {item.label}
              </NextLink>
            );
          })}
        </nav>

        <div className="border-t border-primary/20 p-4">
          <p className="text-center text-xs text-primary-foreground/50">{brand.version}</p>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-border bg-background/80 px-6 py-4 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-lg p-2 hover:bg-muted lg:hidden"
            aria-label={labels.openMenu}
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          {headerRight}
        </header>
        <main key={pathname} className="flex-1 animate-fade-up p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
