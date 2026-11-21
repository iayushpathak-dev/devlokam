import { HOME_SECTIONS } from "@/lib/routes";

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Sections will become components: Hero, Categories, TempleMap, PopularTemples, ... */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24">
        <h1 className="text-4xl font-semibold">Discover Temples Across India</h1>
      </section>
      <section id={HOME_SECTIONS.map} />
      <section id={HOME_SECTIONS.popular} />
      <section id={HOME_SECTIONS.states} />
      <section id={HOME_SECTIONS.routes} />
      <section id={HOME_SECTIONS.festivals} />
      <section id={HOME_SECTIONS.guides} />
    </main>
  );
}
