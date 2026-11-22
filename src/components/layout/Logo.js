import Link from "@/components/ui/Link";
import { cn } from "@/lib/utils";

// variant "light" = navbar on cream background, "dark" = footer on maroon.
// Slightly smaller below the sm breakpoint so the navbar fits 360px phones.
export default function Logo({ site, variant = "light" }) {
  const dark = variant === "dark";
  return (
    <Link href="/" className="group flex min-w-0 shrink items-center gap-2">
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-smooth group-hover:scale-105 sm:h-10 sm:w-10",
          dark ? "gradient-gold shadow-gold" : "gradient-sunset shadow-glow",
        )}
      >
        <span className={cn("font-sanskrit text-lg sm:text-xl", dark ? "text-maroon" : "text-primary-foreground")}>
          {site.logoSymbol}
        </span>
      </div>
      <div className="min-w-0 leading-tight">
        <div className={cn("truncate font-display text-xl font-semibold sm:text-2xl", !dark && "text-foreground")}>
          {site.name}
        </div>
        <div
          className={cn(
            "whitespace-nowrap text-[9px] uppercase tracking-[0.15em] sm:text-[10px] sm:tracking-[0.2em]",
            dark ? "text-gold-light" : "text-muted-foreground",
          )}
        >
          {site.tagline}
        </div>
      </div>
    </Link>
  );
}
