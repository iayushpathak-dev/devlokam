"use client";

import { useState } from "react";
import Link from "@/components/ui/Link";
import { Menu, Search, X } from "lucide-react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import Button from "@/components/ui/Button";

export default function Navbar({ site, ui }) {
  const [open, setOpen] = useState(false);
  const { links, cta } = site.nav;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-2">
        <Logo site={site} />

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label={ui.nav.mainLabel}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-smooth hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Language dropdown sits just before "Plan Yatra", 30px gap on desktop. */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-7.5">
          <LanguageSwitcher label={ui.language.selectLabel} />
          <Button href="/search" variant="ghost" size="icon" className="lg:hidden" aria-label={ui.nav.searchLabel}>
            <Search className="h-5 w-5" />
          </Button>
          {/* Wrapper carries the visibility: Button's own inline-flex would
              override a "hidden" class passed to it. */}
          <div className="hidden lg:block">
            <Button href={cta.href} variant="saffron" size="sm">
              {cta.label}
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={ui.nav.menuLabel}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="container flex flex-col gap-3 py-4" aria-label={ui.nav.mobileLabel}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-foreground/80"
              >
                {link.label}
              </Link>
            ))}
            <Button href={cta.href} variant="saffron" size="sm" onClick={() => setOpen(false)}>
              {cta.label}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
