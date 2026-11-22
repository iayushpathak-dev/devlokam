import Link from "@/components/ui/Link";
import { ChevronRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getStates } from "@/lib/content";

// States from data/states.json plus every state that has temples.
// Sorted by temple count (most first), then by name.
export default async function StatesGrid({ section }) {
  const states = (await getStates()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  if (!states.length) return null;
  return (
    <section id={section.id} className="bg-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {states.map((state) => (
            <Link
              key={state.slug}
              href={`/search?state=${encodeURIComponent(state.nameEn)}`}
              className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 py-3.5 transition-smooth hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="text-sm font-medium text-foreground transition-smooth group-hover:text-primary">
                {state.name}
              </span>
              <span className="flex items-center gap-1.5">
                {state.count > 0 && (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    {state.count}
                  </span>
                )}
                <ChevronRight
                  className="h-4 w-4 text-muted-foreground transition-smooth group-hover:translate-x-1 group-hover:text-primary rtl:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
