import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Categories({ section }) {
  return (
    <section id={section.id} className="bg-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {section.items.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition-smooth group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="mb-3 inline-block text-4xl transition-smooth group-hover:scale-110" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-semibold leading-tight text-foreground">{item.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.count} temples</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
