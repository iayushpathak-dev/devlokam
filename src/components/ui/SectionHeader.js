import { cn } from "@/lib/utils";

export default function SectionHeader({ eyebrow, title, subtitle, align = "center", className, titleId }) {
  return (
    <div className={cn(align === "center" && "text-center", "mb-12", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      )}
      <h2 id={titleId} className="font-display text-4xl font-semibold text-foreground md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-3 text-muted-foreground", align === "center" && "mx-auto max-w-xl")}>{subtitle}</p>
      )}
    </div>
  );
}
