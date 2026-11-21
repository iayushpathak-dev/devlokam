import Link from "next/link";
import { cn } from "@/lib/utils";

// variant "light" = navbar on cream background, "dark" = footer on maroon.
export default function Logo({ site, variant = "light" }) {
  const dark = variant === "dark";
  return (
    <Link href="/" className="group flex items-center gap-2">
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full transition-smooth group-hover:scale-105",
          dark ? "gradient-gold shadow-gold" : "gradient-sunset shadow-glow",
        )}
      >
        <span className={cn("font-sanskrit text-xl", dark ? "text-maroon" : "text-primary-foreground")}>
          {site.logoSymbol}
        </span>
      </div>
      <div className="leading-tight">
        <div className={cn("font-display text-2xl font-semibold", !dark && "text-foreground")}>{site.name}</div>
        <div
          className={cn("text-[10px] uppercase tracking-[0.2em]", dark ? "text-gold-light" : "text-muted-foreground")}
        >
          {site.tagline}
        </div>
      </div>
    </Link>
  );
}
