import Link from "next/link";
import Logo from "./Logo";
import Icon from "@/components/ui/Icon";
import { ROUTES } from "@/lib/routes";

export default function Footer({ site }) {
  const f = site.footer;
  return (
    <footer className="bg-maroon text-maroon-foreground">
      <div className="container py-16">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="max-w-sm sm:col-span-2">
            <div className="mb-4">
              <Logo site={site} variant="dark" />
            </div>
            <p className="mb-6 text-sm leading-relaxed text-maroon-foreground/75">{f.description}</p>
            <ul className="flex gap-3" aria-label="Social media links">
              {f.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon-foreground/10 transition-smooth hover:bg-gold hover:text-maroon"
                  >
                    <Icon name={s.icon} className="h-4 w-4" strokeWidth={2} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {f.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className="mb-4 font-display text-lg font-semibold text-gold-light">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-maroon-foreground/75 transition-smooth hover:text-gold-light"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mb-8 border-t border-maroon-foreground/15 pt-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            {f.popularSearchesTitle}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {f.popularSearches.map((term) => (
              <li key={term}>
                <Link
                  href={ROUTES.search(term)}
                  className="text-xs text-maroon-foreground/60 transition-smooth hover:text-gold-light"
                >
                  · {term}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-maroon-foreground/60 md:flex-row">
          <p>{f.copyright}</p>
          <nav aria-label="Legal">
            <ul className="flex gap-5">
              {f.legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-smooth hover:text-gold-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
