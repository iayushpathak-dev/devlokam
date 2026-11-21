import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getSite } from "@/lib/content";

export default function StatesGrid({ section }) {
  const states = section.states ?? getSite().states;
  return (
    <section id={section.id} className="bg-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {states.map((state) => (
            <Link
              key={state}
              href={`/search?state=${encodeURIComponent(state)}`}
              className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5 transition-smooth hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="text-sm font-medium text-foreground transition-smooth group-hover:text-primary">
                {state}
              </span>
              <ChevronRight
                className="h-4 w-4 text-muted-foreground transition-smooth group-hover:translate-x-1 group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
