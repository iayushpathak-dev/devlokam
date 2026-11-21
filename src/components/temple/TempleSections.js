import { BookOpen, CircleCheck, CircleX, CloudSun, HeartHandshake, Hotel, Landmark, ListChecks, Music2, Siren, Sparkles, Ticket } from "lucide-react";
import Icon from "@/components/ui/Icon";
import Faq from "@/components/ui/Faq";
import { cn, get, hasValue } from "@/lib/utils";

/* ---------- small building blocks ---------- */

export function Section({ title, children }) {
  return (
    <section>
      <h2 className="mb-4 font-display text-2xl font-semibold text-foreground md:text-3xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-foreground/80">{children}</div>
    </section>
  );
}

function Muted({ children }) {
  return <p className="text-sm italic text-muted-foreground">{children}</p>;
}

function EmptyBox({ icon, children }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-dashed border-border/60 bg-muted/20 p-6 text-muted-foreground">
      {icon && <span className="shrink-0 text-muted-foreground/70">{icon}</span>}
      <p className="text-sm italic">{children}</p>
    </div>
  );
}

function StatBox({ icon, label, value, muted }) {
  return (
    <div className={cn("rounded-xl border border-border/60 bg-muted/30 p-4", muted && "border-dashed")}>
      <div className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
        {icon} {label}
      </div>
      <div className={cn("text-sm", muted ? "italic text-muted-foreground" : "text-foreground")}>{value}</div>
    </div>
  );
}

function Chips({ items, icon }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-foreground"
        >
          {icon && <Icon name={icon} className="mr-1.5 h-3.5 w-3.5" />}
          {item}
        </span>
      ))}
    </div>
  );
}

function PlaceList({ items, icon }) {
  return (
    <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
      {items.map((p) => (
        <li key={p.name} className="rounded-xl border border-border/60 bg-card p-4">
          <div className="mb-1 flex items-start justify-between gap-3">
            <h3 className="inline-flex items-center gap-2 font-semibold text-foreground">
              <Icon name={icon} className="h-4 w-4 text-primary" /> {p.name}
            </h3>
            {p.distance && <span className="whitespace-nowrap text-xs text-muted-foreground">{p.distance}</span>}
          </div>
          {p.description && <p className="text-sm text-muted-foreground">{p.description}</p>}
        </li>
      ))}
    </ul>
  );
}

function BulletList({ items, color, empty }) {
  if (!items.length) return <Muted>{empty}</Muted>;
  return (
    <ul className="list-none space-y-2">
      {items.map((x) => (
        <li key={x} className="flex gap-2">
          <span className={color}>•</span>
          {x}
        </li>
      ))}
    </ul>
  );
}

/* ---------- section renderers, keyed by "type" in temple.json ---------- */

const RENDERERS = {
  paragraph: ({ cfg, d }) => (hasValue(d[cfg.field]) ? <p>{d[cfg.field]}</p> : <Muted>{cfg.empty}</Muted>),

  quote: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <div className="rounded-2xl border-l-4 border-primary bg-muted/30 p-5 text-foreground/80">
        <BookOpen className="mb-2 h-5 w-5 text-primary" aria-hidden="true" />
        <p>{d[cfg.field]}</p>
      </div>
    ) : (
      <EmptyBox icon={<BookOpen className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  chips: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? <Chips items={d[cfg.field]} icon={cfg.icon} /> : <Muted>{cfg.empty}</Muted>,

  checklist: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <ul className="grid list-none gap-2 sm:grid-cols-2">
        {d[cfg.field].map((r) => (
          <li key={r} className="flex items-start gap-2">
            <Sparkles className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> <span>{r}</span>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyBox icon={<Sparkles className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  howToReach: ({ cfg, d }) => (
    <>
      {hasValue(d.howToReach) ? <p className="mb-4">{d.howToReach}</p> : <Muted>{cfg.empty}</Muted>}
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        {cfg.stats.map((s) => (
          <StatBox
            key={s.field}
            icon={<Icon name={s.icon} className="h-4 w-4" />}
            label={s.label}
            value={d[s.field] ?? "—"}
            muted={!d[s.field]}
          />
        ))}
      </div>
    </>
  ),

  doDont: ({ cfg, d }) => {
    const dos = d.doDont?.dos ?? [];
    const donts = d.doDont?.donts ?? [];
    return (
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 inline-flex items-center gap-2 font-semibold text-foreground">
            <CircleCheck className="h-4 w-4 text-primary" aria-hidden="true" /> {cfg.dosLabel}
          </h3>
          <BulletList items={dos} color="text-primary" empty={cfg.empty} />
        </div>
        <div>
          <h3 className="mb-3 inline-flex items-center gap-2 font-semibold text-foreground">
            <CircleX className="h-4 w-4 text-destructive" aria-hidden="true" /> {cfg.dontsLabel}
          </h3>
          <BulletList items={donts} color="text-destructive" empty={cfg.empty} />
        </div>
      </div>
    );
  },

  weather: ({ cfg, d }) => (
    <div className="grid gap-3 sm:grid-cols-3">
      {cfg.seasons.map((s) => (
        <StatBox
          key={s.key}
          icon={<CloudSun className="h-4 w-4" aria-hidden="true" />}
          label={s.label}
          value={d.weather?.[s.key] ?? cfg.empty}
          muted={!d.weather?.[s.key]}
        />
      ))}
    </div>
  ),

  places: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? <PlaceList items={d[cfg.field]} icon={cfg.icon} /> : <EmptyBox>{cfg.empty}</EmptyBox>,

  stays: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <ul className="list-none space-y-3 p-0">
        {d[cfg.field].map((s) => (
          <li key={s.name} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4">
            <Hotel className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">{s.name}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{[s.type, s.distance].filter(Boolean).join(" · ")}</p>
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyBox icon={<Hotel className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  infoGrid: ({ cfg, d }) => (
    <div className="grid gap-3 sm:grid-cols-2">
      {cfg.items.map((it) => (
        <StatBox
          key={it.field}
          icon={<Icon name={it.icon} className="h-4 w-4" />}
          label={it.label}
          value={d[it.field] ?? cfg.empty}
          muted={!d[it.field]}
        />
      ))}
    </div>
  ),

  mantras: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <ul className="list-none space-y-4 p-0">
        {d[cfg.field].map((m, i) => (
          <li key={i} className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex items-start gap-3">
              <Music2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex-1 space-y-2">
                <p className="font-sanskrit text-lg leading-snug text-foreground">{m.sanskrit}</p>
                {m.transliteration && <p className="text-sm italic text-foreground/80">{m.transliteration}</p>}
                {m.meaning && <p className="text-sm text-muted-foreground">{m.meaning}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyBox icon={<Music2 className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  itinerary: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <ol className="relative list-none space-y-5 border-l-2 border-primary/30 pl-6">
        {d[cfg.field].map((step, i) => (
          <li key={i} className="relative">
            <span
              className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{step.time}</p>
            <p className="mt-0.5 text-sm text-foreground/85">{step.activity}</p>
          </li>
        ))}
      </ol>
    ) : (
      <EmptyBox icon={<ListChecks className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  sevas: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
        {d[cfg.field].map((s, i) => (
          <li key={i} className="rounded-xl border border-border/60 bg-card p-4">
            <div className="mb-1.5 flex items-start justify-between gap-3">
              <h3 className="inline-flex items-center gap-2 font-semibold text-foreground">
                <Ticket className="h-4 w-4 text-primary" aria-hidden="true" /> {s.name}
              </h3>
              {s.price && <span className="whitespace-nowrap text-xs font-medium text-primary">{s.price}</span>}
            </div>
            {s.description && <p className="text-sm text-muted-foreground">{s.description}</p>}
          </li>
        ))}
      </ul>
    ) : (
      <EmptyBox icon={<Ticket className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  adminDonation: ({ cfg, d }) => (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-border/60 bg-card p-5">
        <h3 className="mb-2 inline-flex items-center gap-2 font-semibold text-foreground">
          <Landmark className="h-4 w-4 text-primary" aria-hidden="true" /> {cfg.administrationLabel}
        </h3>
        {d.administration ? (
          <p className="text-sm text-foreground/80">{d.administration}</p>
        ) : (
          <Muted>{cfg.administrationEmpty}</Muted>
        )}
      </div>
      <div className="rounded-2xl border border-border/60 bg-card p-5">
        <h3 className="mb-2 inline-flex items-center gap-2 font-semibold text-foreground">
          <HeartHandshake className="h-4 w-4 text-primary" aria-hidden="true" /> {cfg.donationLabel}
        </h3>
        {d.donationInfo ? <p className="text-sm text-foreground/80">{d.donationInfo}</p> : <Muted>{cfg.donationEmpty}</Muted>}
      </div>
    </div>
  ),

  contacts: ({ cfg, d }) =>
    hasValue(d[cfg.field]) ? (
      <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
        {d[cfg.field].map((c) => (
          <li key={c.label} className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 p-4">
            <span className="inline-flex items-center gap-2 text-sm text-foreground">
              <Siren className="h-4 w-4 text-destructive" aria-hidden="true" /> {c.label}
            </span>
            <a
              href={`tel:${c.number.replace(/\s+/g, "")}`}
              className="text-sm font-semibold tabular-nums text-primary hover:underline"
            >
              {c.number}
            </a>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyBox icon={<Siren className="h-5 w-5" />}>{cfg.empty}</EmptyBox>
    ),

  faqs: ({ cfg, d }) => (hasValue(d[cfg.field]) ? <Faq items={d[cfg.field]} /> : <EmptyBox>{cfg.empty}</EmptyBox>),
};

export function TempleMainSections({ sections, details }) {
  return sections.map((cfg) => {
    const Render = RENDERERS[cfg.type];
    if (!Render) return null;
    return (
      <Section key={cfg.title} title={cfg.title}>
        <Render cfg={cfg} d={details} />
      </Section>
    );
  });
}

export function QuickInfoList({ config, details, fallbackAddress }) {
  return (
    <dl className="space-y-4 text-sm">
      {config.items.map((item) => {
        let value = get(details, item.field);
        if (item.field === "address" && !value) value = fallbackAddress;
        if (Array.isArray(value)) value = value.join(", ");
        const muted = !value;
        return (
          <div key={item.field} className="flex gap-3">
            <span className={cn("mt-0.5", muted ? "text-muted-foreground/60" : "text-primary")}>
              <Icon name={item.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{item.label}</dt>
              <dd className={muted ? "italic text-muted-foreground" : "text-foreground"}>
                {muted ? (
                  item.link ? config.notAvailable : config.notListed
                ) : item.link ? (
                  <a href={value} target="_blank" rel="noopener noreferrer" className="break-all text-primary hover:underline">
                    {value.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
